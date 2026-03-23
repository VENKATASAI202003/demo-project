import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-admin-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  studentsCount = 0;
  companiesCount = 0;
  jobsCount = JSON.parse(localStorage.getItem('jobs') || '[]').length; // Count jobs
  applicationsCount = JSON.parse(localStorage.getItem('applications') || '[]').length; // Count applications

  constructor(private router: Router) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    this.studentsCount = users.filter((u: any) => u.role === 'Student').length;
    this.companiesCount = users.filter((u: any) => u.role === 'Company').length;
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/']);
  }
}