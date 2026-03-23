// application.model.ts
export interface Application {
  id: number; // unique id
  jobId: number; // related job
  studentEmail: string; // applicant
  status: 'Applied' | 'Shortlisted' | 'Interview' | 'Selected' | 'Rejected'; // lifecycle
  appliedDate: string; // ISO date string
}