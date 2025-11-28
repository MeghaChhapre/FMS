import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './feedback-form.component.html',
  styleUrls: ['./feedback-form.component.css']
})
export class FeedbackFormComponent implements OnInit {
  feedbackForm: FormGroup;
  programId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private fb: FormBuilder
  ) {
    this.feedbackForm = this.fb.group({
      q1: ['', [Validators.required, Validators.min(1), Validators.max(5)]],
      q2: ['', [Validators.required, Validators.min(1), Validators.max(5)]],
      q3: ['', [Validators.required, Validators.min(1), Validators.max(5)]],
      q4: ['', [Validators.required, Validators.min(1), Validators.max(5)]],
      q5: ['', [Validators.required, Validators.min(1), Validators.max(5)]],
      comments: ['']
    });
  }

  ngOnInit() {
    this.programId = this.route.snapshot.paramMap.get('id');
  }

  onSubmit() {
    if (this.feedbackForm.valid && this.programId) {
      const val = this.feedbackForm.value;
      const payload = {
        ratings: {
          q1: val.q1,
          q2: val.q2,
          q3: val.q3,
          q4: val.q4,
          q5: val.q5
        },
        comments: val.comments
      };

      this.http.post(`http://localhost:5000/api/programs/${this.programId}/feedback`, payload).subscribe({
        next: () => {
          alert('Feedback submitted!');
          this.router.navigate(['/participant']);
        },
        error: (err) => alert(err.error.message)
      });
    }
  }
}
