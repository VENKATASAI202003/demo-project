// job.model.ts
export interface Job {
  id: number;              // unique id
  role: string;            // job title
  package: number;         // salary package
  eligibilityCgpa: number; // min CGPA
  description: string;     // job details
  companyEmail: string;    // posted by which company
}