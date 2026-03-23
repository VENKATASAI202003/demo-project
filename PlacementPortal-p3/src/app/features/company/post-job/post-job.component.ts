import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-post-job',
  imports: [FormsModule, RouterLink],
  templateUrl: './post-job.component.html',
  styleUrls: ['./post-job.component.css']
})
export class PostJobComponent {
  currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}'); // Logged-in company

  // Job form model
  job = {
    role: '',
    package: 0,
    eligibilityCgpa: 0,
    description: ''
  };

  postJob() {
    if (this.currentUser.role !== 'Company') { // RBAC check
      alert('Only company can post jobs.');
      return;
    }

    const jobs = JSON.parse(localStorage.getItem('jobs') || '[]'); // Existing jobs

    jobs.push({
      id: Date.now(), // New job id
      ...this.job, // Form values
      companyEmail: this.currentUser.email // Link job with company
    });

    localStorage.setItem('jobs', JSON.stringify(jobs)); // Save
    alert('Job posted successfully');

    // Reset form
    this.job = { role: '', package: 0, eligibilityCgpa: 0, description: '' };
  }
}