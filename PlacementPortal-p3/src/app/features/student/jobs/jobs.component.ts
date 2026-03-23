import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-jobs',
  imports: [CommonModule, RouterLink],
  templateUrl: './jobs.component.html',
  styleUrls: ['./jobs.component.css']
})
export class JobsComponent {
  currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}'); // Logged-in user

  // Read jobs from localStorage
  jobs = JSON.parse(localStorage.getItem('jobs') || '[]');
  visibleJobs: any[] = [];

  constructor() {
    // Seed mock jobs if empty (beginner friendly)
    if (this.jobs.length === 0) {
      this.jobs = [
        { id: 1, role: 'Frontend Developer', package: 6.5, eligibilityCgpa: 7, description: 'Angular + CSS', companyEmail: 'hr1@company.com' },
        { id: 2, role: 'Backend Developer', package: 8.0, eligibilityCgpa: 7.5, description: '.NET Core + SQL', companyEmail: 'hr2@company.com' }
      ];
      localStorage.setItem('jobs', JSON.stringify(this.jobs));
    }

    this.refreshVisibleJobs();
  }

  refreshVisibleJobs() {
    const applications = JSON.parse(localStorage.getItem('applications') || '[]');
    const appliedJobIds = applications
      .filter((a: any) => a.studentEmail === this.currentUser.email)
      .map((a: any) => a.jobId);

    this.visibleJobs = this.jobs.filter((j: any) => !appliedJobIds.includes(j.id));
  }

  apply(jobId: number) {
    if (this.currentUser.role !== 'Student') { // Only students can apply
      alert('Only students can apply.');
      return;
    }

    const applications = JSON.parse(localStorage.getItem('applications') || '[]'); // Existing applications

    const alreadyApplied = applications.some((a: any) => // Prevent duplicate apply
      a.jobId === jobId && a.studentEmail === this.currentUser.email
    );

    if (alreadyApplied) {
      alert('You already applied for this job.');
      return;
    }

    applications.push({
      id: Date.now(), // Unique id
      jobId, // Which job
      studentEmail: this.currentUser.email, // Student identity
      status: 'Applied', // Initial status
      appliedDate: new Date().toISOString() // Apply timestamp
    });

    localStorage.setItem('applications', JSON.stringify(applications)); // Save
    alert('Application submitted successfully.');
    this.refreshVisibleJobs();
  }
}