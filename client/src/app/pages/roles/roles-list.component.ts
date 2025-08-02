import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-roles-list',
  template: `
    <div class="container mt-3">
      <h2>Roles</h2>
      <button (click)="goNew()" class="btn btn-success mb-3">Nuevo Rol</button>

      <table class="table table-striped">
        <thead>
          <tr>
            <th>Nombre del Rol</th>
            <th>Total Usuarios</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let r of roles">
            <td>{{ r.name }}</td>
            <td>{{ r.totalUsers }}</td>
            <td>
              <button (click)="editRole(r.id)" class="btn btn-primary btn-sm me-2">Editar</button>
              <button (click)="deleteRole(r.id)" class="btn btn-danger btn-sm">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class RolesListComponent implements OnInit {
  roles: any[] = [];

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.loadRoles();
  }

  loadRoles() {
    this.authService.getRoles().subscribe({
      next: roles => this.roles = roles,
      error: () => alert('Error cargando roles')
    });
  }

  goNew() {
    this.router.navigate(['/roles/new']);
  }

  editRole(id: string) {
    this.router.navigate(['/roles/edit', id]);
  }

  deleteRole(id: string) {
    if(confirm('¿Seguro que quieres eliminar este rol?')) {
      this.authService.deleteRole(id).subscribe({
        next: () => {
          alert('Rol eliminado');
          this.loadRoles();
        },
        error: () => alert('Error eliminando rol')
      });
    }
  }
}
