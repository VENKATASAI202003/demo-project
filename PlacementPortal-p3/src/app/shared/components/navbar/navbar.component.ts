import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav *ngIf="currentUser?.role">
      <a routerLink="/">Home</a>

      <ng-container *ngIf="currentUser.role === 'Student'">
        <a routerLink="/student/dashboard">Dashboard</a>
        <a routerLink="/student/profile">Profile</a>
        <a routerLink="/student/jobs">Jobs</a>
        <a routerLink="/student/applications">Applications</a>
      </ng-container>

      <ng-container *ngIf="currentUser.role === 'Company'">
        <a routerLink="/company/dashboard">Dashboard</a>
        <a routerLink="/company/post-job">Post Job</a>
        <a routerLink="/company/applicants">Applicants</a>
      </ng-container>

      <ng-container *ngIf="currentUser.role === 'Admin'">
        <a routerLink="/admin/dashboard">Dashboard</a>
        <a routerLink="/admin/users">Users</a>
      </ng-container>

      <button (click)="logout()">Logout</button>
    </nav>
  `,
  styles: [`
    nav { display: flex; gap: 10px; padding: 10px; border-bottom: 1px solid #ddd; }
    a { text-decoration: none; color: #2563eb; }
    button { padding: 6px 10px; cursor: pointer; }
  `]
})
export class NavbarComponent {
  currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

  constructor(private router: Router) {}

  logout(): void {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/']);
  }
}