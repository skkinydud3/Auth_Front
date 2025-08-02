import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

interface User {
  id: string;
  email: string;
  fullName: string;
  roles: string[];
}

interface Role {
  id: string;
  name: string;
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  roles: Role[] = [];
  userForm: FormGroup;
  editingUser: User | null = null;
  showForm = false;
  loading = false;

  constructor(
    private authService: AuthService,
    private fb: FormBuilder
  ) {
    this.userForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      fullName: ['', Validators.required],
      password: ['', Validators.required],
      roleId: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.loadUsers();
    this.loadRoles();
  }

  loadUsers() {
    this.loading = true;
    this.authService.getAllUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this.loading = false;
      }
    });
  }

  loadRoles() {
    this.authService.getRoles().subscribe({
      next: (roles) => {
        this.roles = roles;
      },
      error: (error) => {
        console.error('Error loading roles:', error);
      }
    });
  }

  showCreateForm() {
    this.editingUser = null;
    this.userForm.reset();
    this.userForm.get('password')?.setValidators([Validators.required]);
    this.userForm.get('password')?.updateValueAndValidity();
    this.showForm = true;
  }

  editUser(user: User) {
    this.editingUser = user;
    this.userForm.patchValue({
      email: user.email,
      fullName: user.fullName,
      roleId: user.roles[0] || ''
    });
    this.userForm.get('password')?.clearValidators();
    this.userForm.get('password')?.updateValueAndValidity();
    this.showForm = true;
  }

  onSubmit() {
    if (this.userForm.valid) {
      const formData = this.userForm.value;
      
      if (this.editingUser) {
        // Para editar, primero actualizamos el usuario y luego asignamos el rol
        this.updateUser(formData);
      } else {
        // Para crear, registramos el usuario y luego asignamos el rol
        this.createUser(formData);
      }
    }
  }

  createUser(userData: any) {
    this.loading = true;

    const backendData = {
    Name: userData.fullName,
    Email: userData.email,
    Password: userData.password
  };

    this.authService.register(userData).subscribe({
      next: (response) => {
        this.authService.assignRole({
          userId: response.UserId,
          roleId: userData.roleId
        }).subscribe({
          next: () => {
            this.loadUsers();
            this.cancelForm();
            this.loading = false;
          },
          error: (error) => {
            console.error('Error assigning role:', error);
            this.loading = false;
          }
        });
      },
      error: (error) => {
        console.error('Error creating user:', error);
        this.loading = false;
      }
    });
  }

  updateUser(userData: any) {
    if (!this.editingUser) return;
    
    this.loading = true;
    // Asumiendo que tienes un endpoint para actualizar usuarios
    // Si no lo tienes, solo asignamos el rol
    this.authService.assignRole({
      userId: this.editingUser.id,
      roleId: userData.roleId
    }).subscribe({
      next: () => {
        this.loadUsers();
        this.cancelForm();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error updating user:', error);
        this.loading = false;
      }
    });
  }

  deleteUser(userId: string) {
    if (confirm('¿Estás seguro de que quieres eliminar este usuario?')) {
      this.loading = true;
      // Asumiendo que tienes un endpoint para eliminar usuarios
      // Si no lo tienes, podrías implementarlo en el AuthService
      console.log('Delete user not implemented yet');
      this.loading = false;
    }
  }

  cancelForm() {
    this.showForm = false;
    this.editingUser = null;
    this.userForm.reset();
  }

  getRoleName(roleId: string): string {
    const role = this.roles.find(r => r.id === roleId);
    return role ? role.name : roleId;
  }
}