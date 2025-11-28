import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './report.component.html',
  styleUrls: ['./report.component.css']
})
export class ReportComponent implements OnInit {
  programs: any[] = [];
  faculties: any[] = [];
  selectedProgramId = '';
  selectedFacultyId = '';
  programReport: any = null;
  facultyReport: any = null;

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.http.get<any[]>('http://localhost:5000/api/programs').subscribe(data => this.programs = data);
    this.http.get<any[]>('http://localhost:5000/api/faculties').subscribe(data => this.faculties = data);
  }

  loadProgramReport() {
    if (!this.selectedProgramId) return;
    this.programReport = null; // Reset report while loading
    this.http.get(`http://localhost:5000/api/reports/program/${this.selectedProgramId}/summary`)
      .subscribe({
        next: (data) => this.programReport = data,
        error: (err) => {
          console.error('Error loading program report', err);
          this.programReport = null; // Ensure it stays null or handle error state
        }
      });
  }

  loadFacultyReport() {
    if (!this.selectedFacultyId) return;
    this.facultyReport = null;
    this.http.get(`http://localhost:5000/api/reports/faculty/${this.selectedFacultyId}`)
      .subscribe({
        next: (data) => this.facultyReport = data,
        error: (err) => console.error('Error loading faculty report', err)
      });
  }

  getFacultyName(id: string) {
    const f = this.faculties.find(x => x._id === id);
    return f ? f.name : 'Faculty';
  }
}
