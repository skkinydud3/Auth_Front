import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="registerForm" (ngSubmit)="onRegister()" class="mx-auto mt-5 p-4 border rounded" style="max-width: 400px;">
      <h2 class="mb-4 text-center">Crear Cuenta</h2>

      <div class="mb-3">
        <label for="fullName" class="form-label">Nombre Completo</label>
        <input
          type="text"
          id="fullName"
          formControlName="fullName"
          class="form-control"
          [class.is-invalid]="registerForm.get('fullName')?.invalid && registerForm.get('fullName')?.touched"
          placeholder="Tu nombre completo"
        />
        <div class="invalid-feedback" *ngIf="registerForm.get('fullName')?.invalid && registerForm.get('fullName')?.touched">
          Nombre completo es requerido
        </div>
      </div>

      <div class="mb-3">
        <label for="email" class="form-label">Email</label>
        <input
          type="email"
          id="email"
          formControlName="email"
          class="form-control"
          [class.is-invalid]="registerForm.get('email')?.invalid && registerForm.get('email')?.touched"
          placeholder="email@ejemplo.com"
        />
        <div class="invalid-feedback" *ngIf="registerForm.get('email')?.invalid && registerForm.get('email')?.touched">
          Email es requerido y debe ser válido
        </div>
      </div>

      <div class="mb-3">
        <label for="password" class="form-label">Contraseña</label>
        <input
          type="password"
          id="password"
          formControlName="password"
          class="form-control"
          [class.is-invalid]="registerForm.get('password')?.invalid && registerForm.get('password')?.touched"
          placeholder="Tu contraseña"
        />
        <div class="invalid-feedback" *ngIf="registerForm.get('password')?.invalid && registerForm.get('password')?.touched">
          <span *ngIf="registerForm.get('password')?.errors?.['required']">Contraseña es requerida</span>
          <span *ngIf="registerForm.get('password')?.errors?.['minlength']">Contraseña debe tener al menos 6 caracteres</span>
        </div>
      </div>

      <button type="submit" class="btn btn-primary w-100" [disabled]="registerForm.invalid || loading">
        {{ loading ? 'Registrando...' : 'Registrarse' }}
      </button>

      <p class="mt-3 text-center text-success" *ngIf="message">{{ message }}</p>
      <p class="mt-3 text-center text-danger" *ngIf="errorMsg">{{ errorMsg }}</p>

      <div class="mt-3 text-center">
        <a href="/login" class="text-decoration-none">¿Ya tienes cuenta? Inicia sesión aquí</a>
      </div>
    </form>
  `,
  styles: [`
    .form-control.is-invalid {
      border-color: #dc3545;
    }
    .invalid-feedback {
      display: block;
      color: #dc3545;
      font-size: 0.875em;
      margin-top: 0.25rem;
    }
  `]
})
export class RegisterComponent {
  registerForm: FormGroup;
  message = '';
  errorMsg = '';
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onRegister() {
    if (this.registerForm.valid) {
      this.loading = true;
      this.message = '';
      this.errorMsg = '';

      const backendData = {
      Name: this.registerForm.value.fullName,
      Email: this.registerForm.value.email,
      Password: this.registerForm.value.password
    };
      
      this.authService.register(this.registerForm.value).subscribe({
        next: () => {
          this.loading = false;
          this.message = 'Cuenta creada exitosamente. Redirigiendo al login...';
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        },
        error: (error) => {
          this.loading = false;
          this.errorMsg = error.error?.message || 'Error al crear la cuenta';
        }
      });
    }
  }
}