import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-roles-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="container mt-3">
      <h2>{{ isEdit ? 'Editar Rol' : 'Nuevo Rol' }}</h2>

      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div class="mb-3">
          <label class="form-label">Nombre del Rol</label>
          <input type="text" class="form-control" formControlName="roleName" />
        </div>

        <button type="submit" class="btn btn-primary" [disabled]="form.invalid">
          {{ isEdit ? 'Actualizar' : 'Crear' }}
        </button>
        <button type="button" class="btn btn-secondary ms-2" (click)="cancel()">Cancelar</button>
      </form>
    </div>
  `
})
export class RolesFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  roleId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.roleId = this.route.snapshot.paramMap.get('id');
    this.isEdit = !!this.roleId;

    this.form = this.fb.group({
      roleName: ['', Validators.required]
    });

    if (this.isEdit && this.roleId) {
    }
  }

  onSubmit() {
    if (this.form.invalid) return;

    const roleName = this.form.value.roleName;

    if (this.isEdit) {
      alert('Editar rol: funcionalidad pendiente');
    } else {
      this.authService.createRole({ roleName }).subscribe({
        next: () => {
          alert('Rol creado con éxito');
          this.router.navigate(['/roles']);
        },
        error: () => alert('Error creando rol')
      });
    }
  }

  cancel() {
    this.router.navigate(['/roles']);
  }
}
