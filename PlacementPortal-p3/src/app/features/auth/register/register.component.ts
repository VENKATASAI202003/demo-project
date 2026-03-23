import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user = {
    name: '',
    email: '',
    password: '',
    role: 'Student'
  };

  constructor(private router: Router) {}

  register() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const exists = users.some((u: any) => u.email?.toLowerCase() === this.user.email.trim().toLowerCase());

    if (exists) {
      alert('Email already registered');
      return;
    }

    users.push({ ...this.user, id: Date.now() });
    localStorage.setItem('users', JSON.stringify(users));

    alert('Registered successfully. Please login.');
    this.router.navigate(['']);
  }
}