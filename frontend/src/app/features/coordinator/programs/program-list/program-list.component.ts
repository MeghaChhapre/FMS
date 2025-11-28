import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-program-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './program-list.component.html',
  styleUrls: ['./program-list.component.css']
})
export class ProgramListComponent implements OnInit {
  programs: any[] = [];
  courses: any[] = [];
  faculties: any[] = [];
  programForm: FormGroup;
  apiUrl = 'http://localhost:5000/api/programs';
  editMode = false;
  currentProgramId: string | null = null;

  constructor(private http: HttpClient, private fb: FormBuilder) {
    this.programForm = this.fb.group({
      course: ['', Validators.required],
      faculties: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      location: ['', Validators.required],
      capacity: ['', Validators.required],
      status: ['SCHEDULED']
    });
  }

  ngOnInit() {
    this.loadPrograms();
    this.loadCourses();
    this.loadFaculties();
  }

  loadPrograms() {
    this.http.get<any[]>(this.apiUrl).subscribe(data => this.programs = data);
  }

  loadCourses() {
    this.http.get<any[]>('http://localhost:5000/api/courses').subscribe(data => this.courses = data);
  }

  loadFaculties() {
    this.http.get<any[]>('http://localhost:5000/api/faculties').subscribe(data => this.faculties = data);
  }

  getFacultyNames(faculties: any[]): string {
    if (!faculties || faculties.length === 0) return 'None';
    return faculties.map(f => f.name).join(', ');
  }

  onSubmit() {
    if (this.programForm.valid) {
      const val = this.programForm.value;
      // Convert single faculty selection to array for backend
      const payload = {
        ...val,
        faculties: [val.faculties]
      };

      if (this.editMode && this.currentProgramId) {
        this.http.put(`${this.apiUrl}/${this.currentProgramId}`, payload).subscribe(() => {
          this.loadPrograms();
          this.resetForm();
        });
      } else {
        this.http.post(this.apiUrl, payload).subscribe(() => {
          this.loadPrograms();
          this.resetForm();
        });
      }
    }
  }

  editProgram(program: any) {
    this.editMode = true;
    this.currentProgramId = program._id;

    // Format dates for input type="date"
    const startDate = program.startDate ? new Date(program.startDate).toISOString().split('T')[0] : '';
    const endDate = program.endDate ? new Date(program.endDate).toISOString().split('T')[0] : '';

    this.programForm.patchValue({
      course: program.course?._id || program.course,
      faculties: (program.faculties && program.faculties.length > 0) ? (program.faculties[0]._id || program.faculties[0]) : '',
      startDate: startDate,
      endDate: endDate,
      location: program.location,
      capacity: program.capacity,
      status: program.status
    });
  }

  deleteProgram(id: string) {
    if (confirm('Are you sure you want to delete this program?')) {
      this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => this.loadPrograms());
    }
  }

  resetForm() {
    this.programForm.reset();
    this.editMode = false;
    this.currentProgramId = null;
  }
}
