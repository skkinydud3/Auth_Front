import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="login-container">
      <form [formGroup]="loginForm" (ngSubmit)="onLogin()" class="mx-auto mt-5 p-4 border rounded" style="max-width: 400px;">
        <h2 class="mb-4 text-center">Iniciar Sesión</h2>

        <div class="mb-3">
          <label for="emailLogin" class="form-label">Email</label>
          <input
            type="email"
            id="emailLogin"
            formControlName="email"
            class="form-control"
            [class.is-invalid]="loginForm.get('email')?.invalid && loginForm.get('email')?.touched"
            placeholder="email@ejemplo.com"
          />
          <div class="invalid-feedback" *ngIf="loginForm.get('email')?.invalid && loginForm.get('email')?.touched">
            Email es requerido y debe ser válido
          </div>
        </div>

        <div class="mb-3">
          <label for="passwordLogin" class="form-label">Contraseña</label>
          <input
            type="password"
            id="passwordLogin"
            formControlName="password"
            class="form-control"
            [class.is-invalid]="loginForm.get('password')?.invalid && loginForm.get('password')?.touched"
            placeholder="Tu contraseña"
          />
          <div class="invalid-feedback" *ngIf="loginForm.get('password')?.invalid && loginForm.get('password')?.touched">
            Contraseña es requerida
          </div>
        </div>

        <button type="submit" class="btn btn-primary w-100" [disabled]="loginForm.invalid || loading">
          {{ loading ? 'Iniciando sesión...' : 'Iniciar sesión' }}
        </button>

        <div class="mt-3 text-center" *ngIf="errorMsg">
          <div class="alert alert-danger" role="alert">
            {{ errorMsg }}
          </div>
        </div>
        
        <div class="mt-3 text-center">
          <a routerLink="/register" class="text-decoration-none">¿No tienes cuenta? Regístrate aquí</a>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .login-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
    }

    form {
      background: white;
      box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
      border-radius: 15px !important;
      border: none !important;
    }

    .form-control {
      border-radius: 8px;
      border: 2px solid #e1e5e9;
      padding: 12px 15px;
      font-size: 14px;
      transition: all 0.3s ease;
    }

    .form-control:focus {
      border-color: #667eea;
      box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
    }

    .form-control.is-invalid {
      border-color: #dc3545;
    }

    .invalid-feedback {
      display: block;
      color: #dc3545;
      font-size: 0.875em;
      margin-top: 0.25rem;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none;
      border-radius: 8px;
      padding: 12px;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      transform: none;
      box-shadow: none;
    }

    h2 {
      color: #333;
      font-weight: 600;
      margin-bottom: 2rem;
    }

    .form-label {
      color: #555;
      font-weight: 500;
      margin-bottom: 8px;
    }

    .alert {
      border-radius: 8px;
      border: none;
      font-size: 0.9em;
    }

    a {
      color: #667eea;
      font-weight: 500;
    }

    a:hover {
      color: #764ba2;
    }

    @media (max-width: 576px) {
      .login-container {
        padding: 10px;
      }
      
      form {
        margin: 0 !important;
        width: 100%;
      }
    }
  `]
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMsg = '';
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });

    // Si ya está logueado, redirigir al home
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/home']);
    }
  }

  onLogin() {
    if (this.loginForm.valid) {
      this.loading = true;
      this.errorMsg = '';
      
      this.authService.login(this.loginForm.value).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/home']);
        },
        error: (error) => {
          this.loading = false;
          this.errorMsg = error.error?.message || 'Error al iniciar sesión. Verifica tus credenciales.';
          console.error('Login error:', error);
        }
      });
    } else {
      // Marcar todos los campos como touched para mostrar errores
      Object.keys(this.loginForm.controls).forEach(key => {
        this.loginForm.get(key)?.markAsTouched();
      });
    }
  }
}