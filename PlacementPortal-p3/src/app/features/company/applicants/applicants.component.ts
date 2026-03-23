import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-applicants',
  imports: [CommonModule, RouterLink],
  templateUrl: './applicants.component.html',
  styleUrls: ['./applicants.component.css']
})
export class ApplicantsComponent {
  currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}'); // Logged-in company
  applicants: any[] = []; // Display data

  constructor() {
    this.loadApplicants(); // Initial load
  }

  loadApplicants() {
    const jobs = JSON.parse(localStorage.getItem('jobs') || '[]'); // All jobs
    const applications = JSON.parse(localStorage.getItem('applications') || '[]'); // All applications
    const users = JSON.parse(localStorage.getItem('users') || '[]'); // All users
    const profiles = JSON.parse(localStorage.getItem('profiles') || '[]'); // Student profiles

    const companyJobIds = jobs // Find only this company jobs
      .filter((j: any) => j.companyEmail === this.currentUser.email)
      .map((j: any) => j.id);

    this.applicants = applications
      .filter((a: any) => companyJobIds.includes(a.jobId))
      .map((a: any) => {
        const student = users.find((u: any) => u.email === a.studentEmail);
        const job = jobs.find((j: any) => j.id === a.jobId);
        const profile = profiles.find((p: any) => p.email === a.studentEmail);
        return {
          ...a,
          studentName: student?.name || a.studentEmail,
          jobRole: job?.role || 'Unknown Job',
          cgpa: profile?.cgpa ?? 'N/A'
        };
      });
  }

  updateStatus(applicationId: number, status: string) {
    const applications = JSON.parse(localStorage.getItem('applications') || '[]'); // Load raw list
    const index = applications.findIndex((a: any) => a.id === applicationId); // Find target row

    if (index < 0) return; // Safety check

    applications[index].status = status; // Update status
    localStorage.setItem('applications', JSON.stringify(applications)); // Save changes

    this.loadApplicants(); // Refresh table
  }
}