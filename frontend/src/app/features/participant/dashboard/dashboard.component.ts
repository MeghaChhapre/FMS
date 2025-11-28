import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-participant-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  myEnrollments: any[] = [];
  myFeedback: any[] = [];

  constructor(private http: HttpClient, private authService: AuthService) { }

  ngOnInit() {
    this.loadEnrollments();
    this.loadFeedback();
  }

  loadEnrollments() {
    this.http.get<any[]>('http://localhost:5000/api/programs/my-enrollments').subscribe(data => this.myEnrollments = data);
  }

  loadFeedback() {
    this.http.get<any[]>('http://localhost:5000/api/feedback/my-feedback').subscribe(data => this.myFeedback = data);
  }

  logout() {
    this.authService.logout();
  }
}
