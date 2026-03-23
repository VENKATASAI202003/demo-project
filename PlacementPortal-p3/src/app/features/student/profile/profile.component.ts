import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-profile',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}'); // Logged-in user

  profile = {
    email: '',
    branch: '',
    cgpa: 0,
    skills: ''
  };

  isEditMode = true;

  constructor() {
    const profiles = JSON.parse(localStorage.getItem('profiles') || '[]'); // Existing profiles
    const existing = profiles.find((p: any) => p.email === this.currentUser.email); // Find own profile

    if (existing) {
      this.profile = existing; // Load existing profile
      this.isEditMode = false;
    } else {
      this.profile.email = this.currentUser.email || ''; // Default email
      this.isEditMode = true;
    }
  }

  saveProfile() {
    const profiles = JSON.parse(localStorage.getItem('profiles') || '[]'); // Read all profiles
    const index = profiles.findIndex((p: any) => p.email === this.profile.email); // Find current profile index

    if (index >= 0) profiles[index] = this.profile; // Update old profile
    else profiles.push(this.profile); // Insert new profile

    localStorage.setItem('profiles', JSON.stringify(profiles)); // Save
    alert('Profile saved successfully');
    this.isEditMode = false;
  }

  editProfile() {
    this.isEditMode = true;
  }
}