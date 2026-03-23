import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-applications',
  imports: [CommonModule, RouterLink],
  templateUrl: './applications.component.html',
  styleUrls: ['./applications.component.css']
})
export class ApplicationsComponent {
  currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}'); // Logged-in user
  applications: any[] = []; // Final display data

  constructor() {
    const allApplications = JSON.parse(localStorage.getItem('applications') || '[]'); // Read all applications
    const jobs = JSON.parse(localStorage.getItem('jobs') || '[]'); // Read all jobs

    // Keep only current student applications and add job role text
    this.applications = allApplications
      .filter((a: any) => a.studentEmail === this.currentUser.email)
      .map((a: any) => {
        const job = jobs.find((j: any) => j.id === a.jobId);
        return { ...a, jobRole: job?.role || 'Unknown Job' };
      });
  }
}