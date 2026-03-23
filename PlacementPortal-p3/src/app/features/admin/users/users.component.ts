import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-users',
  imports: [CommonModule, RouterLink],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent {
  users = JSON.parse(localStorage.getItem('users') || '[]'); // Load all users

  get studentUsers() {
    return this.users.filter((u: any) => u.role === 'Student');
  }

  get companyUsers() {
    return this.users.filter((u: any) => u.role === 'Company');
  }

  deleteUser(userId: number) {
    this.users = this.users.filter((u: any) => u.id !== userId); // Remove user by id
    localStorage.setItem('users', JSON.stringify(this.users)); // Save updated list
  }
}