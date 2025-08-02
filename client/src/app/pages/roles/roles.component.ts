import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

interface Role {
  id: string;
  name: string;
}

@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './roles.component.html',
  styleUrls: ['./roles.component.css']
})
export class RolesComponent implements OnInit {
  roles: Role[] = [];
  roleForm: FormGroup;
  showForm = false;
  loading = false;

  constructor(
    private authService: AuthService,
    private fb: FormBuilder
  ) {
    this.roleForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  ngOnInit() {
    this.loadRoles();
  }

  loadRoles() {
    this.loading = true;
    this.authService.getRoles().subscribe({
      next: (roles) => {
        this.roles = roles;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading roles:', error);
        this.loading = false;
      }
    });
  }

  showCreateForm() {
    this.roleForm.reset();
    this.showForm = true;
  }

  onSubmit() {
    if (this.roleForm.valid) {
      this.loading = true;
      const roleData = this.roleForm.value;
      
      this.authService.createRole(roleData).subscribe({
        next: () => {
          this.loadRoles();
          this.cancelForm();
          this.loading = false;
        },
        error: (error) => {
          console.error('Error creating role:', error);
          this.loading = false;
        }
      });
    }
  }

  deleteRole(roleId: string, roleName: string) {
    if (confirm(`¿Estás seguro de que quieres eliminar el rol "${roleName}"?`)) {
      this.loading = true;
      this.authService.deleteRole(roleId).subscribe({
        next: () => {
          this.loadRoles();
          this.loading = false;
        },
        error: (error) => {
          console.error('Error deleting role:', error);
          this.loading = false;
        }
      });
    }
  }

  cancelForm() {
    this.showForm = false;
    this.roleForm.reset();
  }

  trackByRoleId(index: number, role: Role) {
  return role.id;
}
}