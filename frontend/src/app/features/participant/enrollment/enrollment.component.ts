import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-enrollment',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './enrollment.component.html',
  styleUrls: ['./enrollment.component.css']
})
export class EnrollmentComponent implements OnInit {
  programs: any[] = [];
  myEnrollments: any[] = [];

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.loadPrograms();
    this.loadMyEnrollments();
  }

  loadPrograms() {
    this.http.get<any[]>('http://localhost:5000/api/programs').subscribe(data => this.programs = data);
  }

  loadMyEnrollments() {
    this.http.get<any[]>('http://localhost:5000/api/programs/my-enrollments').subscribe(data => this.myEnrollments = data);
  }

  canEnroll(program: any): boolean {
    // Check if already enrolled
    if (this.myEnrollments.find(e => e._id === program._id)) return false;
    // Check capacity
    if (program.enrolledParticipants && program.enrolledParticipants.length >= program.capacity) return false;
    // Check status
    if (program.status !== 'SCHEDULED') return false;
    return true;
  }

  enroll(programId: string) {
    this.http.post(`http://localhost:5000/api/programs/${programId}/enroll`, {}).subscribe({
      next: () => {
        alert('Enrolled successfully!');
        this.loadPrograms();
        this.loadMyEnrollments();
      },
      error: (err) => alert(err.error.message)
    });
  }

  getStatusText(program: any): string {
    if (this.myEnrollments.find(e => e._id === program._id)) return 'Already Enrolled';
    if (program.enrolledParticipants && program.enrolledParticipants.length >= program.capacity) return 'Full';
    if (program.status !== 'SCHEDULED' && program.status !== 'OPEN') return 'Not Open';
    return 'Unavailable';
  }
}
