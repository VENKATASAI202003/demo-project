import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-job-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <h3>{{ job?.role }}</h3>
      <p><strong>Package:</strong> {{ job?.package }} LPA</p>
      <p><strong>Eligibility:</strong> {{ job?.eligibilityCgpa }} CGPA</p>
      <p><strong>Description:</strong> {{ job?.description }}</p>
      <p><strong>Company:</strong> {{ job?.companyEmail }}</p>

      <button *ngIf="showApplyButton" (click)="onApply()">Apply</button>
    </div>
  `,
  styles: [`
    div { border: 1px solid #ddd; border-radius: 8px; padding: 12px; margin: 10px 0; }
    h3 { margin: 0 0 8px 0; }
    p { margin: 4px 0; }
    button { margin-top: 8px; padding: 6px 10px; cursor: pointer; }
  `]
})
export class JobCardComponent {
  @Input() job: any;
  @Input() showApplyButton = true;
  @Output() apply = new EventEmitter<number>();

  onApply(): void {
    this.apply.emit(this.job?.id);
  }
}