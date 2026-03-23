import { Routes } from '@angular/router'; // Angular route type

// Auth pages
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';

// Student pages
import { DashboardComponent as StudentDashboard } from './features/student/dashboard/dashboard.component';
import { JobsComponent } from './features/student/jobs/jobs.component';
import { ApplicationsComponent } from './features/student/applications/applications.component';
import { ProfileComponent } from './features/student/profile/profile.component';

// Company pages
import { DashboardComponent as CompanyDashboard } from './features/company/dashboard/dashboard.component';
import { PostJobComponent } from './features/company/post-job/post-job.component';
import { ApplicantsComponent } from './features/company/applicants/applicants.component';

// Admin pages
import { DashboardComponent as AdminDashboard } from './features/admin/dashboard/dashboard.component';
import { UsersComponent } from './features/admin/users/users.component';

// Route list used by Angular router
export const routes: Routes = [
  { path: '', component: LoginComponent }, // default page
  { path: 'register', component: RegisterComponent }, // register page

  // student routes
  { path: 'student/dashboard', component: StudentDashboard },
  { path: 'student/jobs', component: JobsComponent },
  { path: 'student/applications', component: ApplicationsComponent },
  { path: 'student/profile', component: ProfileComponent },

  // company routes
  { path: 'company/dashboard', component: CompanyDashboard },
  { path: 'company/post-job', component: PostJobComponent },
  { path: 'company/applicants', component: ApplicantsComponent },

  // admin routes
  { path: 'admin/dashboard', component: AdminDashboard },
  { path: 'admin/users', component: UsersComponent },

  // fallback
  { path: '**', redirectTo: '' }
];