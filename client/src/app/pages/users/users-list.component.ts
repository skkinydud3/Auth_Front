import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users-list',
  template: `
    <div class="container mt-3">
      <h2>Usuarios</h2>
      <button (click)="goNew()" class="btn btn-success mb-3">Nuevo Usuario</button>

      <table class="table table-striped">
        <thead>
          <tr>
            <th>Nombre Completo</th>
            <th>Email</th>
            <th>Roles</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let u of users">
            <td>{{ u.fullName }}</td>
            <td>{{ u.email }}</td>
            <td>{{ u.roles.join(', ') }}</td>
            <td>
              <button (click)="editUser(u.id)" class="btn btn-primary btn-sm me-2">Editar</button>
              <button (click)="deleteUser(u.id)" class="btn btn-danger btn-sm">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class UsersListComponent implements OnInit {
  users: any[] = [];

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.authService.getAllUsers().subscribe({
      next: users => this.users = users,
      error: err => alert('Error cargando usuarios')
    });
  }

  goNew() {
    this.router.navigate(['/users/new']);
  }

  editUser(id: string) {
    this.router.navigate(['/users/edit', id]);
  }

  deleteUser(id: string) {
    if(confirm('¿Seguro que quieres eliminar este usuario?')) {
      // Aquí deberías implementar el delete en el backend o servicio
      alert('Funcionalidad de eliminar no implementada aún');
    }
  }
}
