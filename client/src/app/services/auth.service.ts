import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface User {
  id: string;
  email: string;
  fullName: string;
  roles: string[];
}

export interface Role {
  id: string;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = 'https://localhost:5000/api';

  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    const token = localStorage.getItem('token');
    if (token) {
      this.loadUserDetail();
    }
  }

  login(data: any): Observable<any> {
    return this.http.post(`${this.API_URL}/account/login`, data).pipe(
      tap((res: any) => {
        localStorage.setItem('token', res.token);
        this.loadUserDetail();
      })
    );
  }

  loadUserDetail() {
    if (!localStorage.getItem('token')) return;
    
    this.http.get<User>(`${this.API_URL}/account/detail`).subscribe({
      next: user => this.currentUserSubject.next(user),
      error: () => {
        localStorage.removeItem('token');
        this.currentUserSubject.next(null);
      }
    });
  }

  logout() {
    localStorage.removeItem('token');
    this.currentUserSubject.next(null);
  }

  isLoggedIn() {
    return !!localStorage.getItem('token');
  }

  isAdmin() {
    return this.currentUserSubject.value?.roles.includes('Admin') ?? false;
  }

  register(data: any): Observable<any> {
    return this.http.post(`${this.API_URL}/account/register`, data);
  }

  getUserDetail(): Observable<any> {
    return this.http.get(`${this.API_URL}/account/detail`);
  }

  // Métodos para gestión de usuarios
  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.API_URL}/account`);
  }

  updateUser(userId: string, userData: any): Observable<any> {
    return this.http.put(`${this.API_URL}/account/${userId}`, userData);
  }

  deleteUser(userId: string): Observable<any> {
    return this.http.delete(`${this.API_URL}/account/${userId}`);
  }

  // Métodos para gestión de roles
  getRoles(): Observable<Role[]> {
    return this.http.get<Role[]>(`${this.API_URL}/roles`);
  }

  createRole(role: { name: string }): Observable<Role> {
    return this.http.post<Role>(`${this.API_URL}/roles`, role);
  }

  deleteRole(id: string): Observable<any> {
    return this.http.delete(`${this.API_URL}/roles/${id}`);
  }

  // Método para asignar roles
  assignRole(data: { userId: string; roleId: string }): Observable<any> {
    return this.http.post(`${this.API_URL}/roles/assign`, data);
  }

  // Método para remover roles (opcional)
  removeRole(data: { userId: string; roleId: string }): Observable<any> {
    return this.http.post(`${this.API_URL}/roles/remove`, data);
  }
}