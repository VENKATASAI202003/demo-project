import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(private router: Router) {}

  login() {
    const inputEmail = this.email.trim().toLowerCase();

    if (inputEmail === 'admin@gmail.com') {
      if (this.password !== 'admin123') {
        alert('Invalid admin credentials');
        return;
      }

      const adminUser = {
        id: 0,
        name: 'Admin',
        email: 'admin@gmail.com',
        role: 'Admin'
      };

      localStorage.setItem('currentUser', JSON.stringify(adminUser));
      this.router.navigate(['/admin/dashboard']);
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const user = users.find((u: any) =>
      u.email?.toLowerCase() === inputEmail &&
      u.role !== 'Admin' &&
      u.password === this.password
    );

    if (!user) {
      alert('Invalid credentials');
      return;
    }

    localStorage.setItem('currentUser', JSON.stringify(user));

    if (user.role === 'Student') {
      this.router.navigate(['/student/dashboard']);
    } else if (user.role === 'Company') {
      this.router.navigate(['/company/dashboard']);
    } else {
      this.router.navigate(['/admin/dashboard']);
    }
  }
}