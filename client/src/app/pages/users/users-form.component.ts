import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-users-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="container mt-3">
      <h2>{{ isEdit ? 'Editar Usuario' : 'Nuevo Usuario' }}</h2>

      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div class="mb-3">
          <label class="form-label">Nombre Completo</label>
          <input type="text" class="form-control" formControlName="fullName" />
        </div>

        <div class="mb-3">
          <label class="form-label">Email</label>
          <input type="email" class="form-control" formControlName="email" />
        </div>

        <div class="mb-3" *ngIf="!isEdit">
          <label class="form-label">Contraseña</label>
          <input type="password" class="form-control" formControlName="password" />
        </div>

        <div class="mb-3">
          <label class="form-label">Roles (separados por coma)</label>
          <input type="text" class="form-control" formControlName="roles" placeholder="Ejemplo: User,Admin" />
        </div>

        <button type="submit" class="btn btn-primary" [disabled]="form.invalid">
          {{ isEdit ? 'Actualizar' : 'Crear' }}
        </button>
        <button type="button" class="btn btn-secondary ms-2" (click)="cancel()">Cancelar</button>
      </form>
    </div>
  `
})
export class UsersFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  userId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.userId = this.route.snapshot.paramMap.get('id');
    this.isEdit = !!this.userId;

    this.form = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', this.isEdit ? [] : [Validators.required]],
      roles: ['']
    });

    if (this.isEdit && this.userId) {
      this.authService.getAllUsers().subscribe(users => {
        const user = users.find(u => u.id === this.userId);
        if (user) {
          this.form.patchValue({
            fullName: user.fullName,
            email: user.email,
            roles: user.roles.join(',')
          });
          this.form.get('password')?.clearValidators();
          this.form.get('password')?.updateValueAndValidity();
        }
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) return;

    const formData = { ...this.form.value };
    formData.roles = formData.roles.split(',').map((r: string) => r.trim());

    if (this.isEdit && this.userId) {
      alert('Actualizar usuario: Funcionalidad backend pendiente');
    } else {
      this.authService.register(formData).subscribe({
        next: () => {
          alert('Usuario creado con éxito');
          this.router.navigate(['/users']);
        },
        error: () => alert('Error al crear usuario')
      });
    }
  }

  cancel() {
    this.router.navigate(['/users']);
  }
}
