import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-faculty-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './faculty-list.component.html',
  styleUrls: ['./faculty-list.component.css']
})
export class FacultyListComponent implements OnInit {
  faculties: any[] = [];
  facultyForm: FormGroup;
  apiUrl = 'http://localhost:5000/api/faculties';
  editMode = false;
  currentFacultyId: string | null = null;

  constructor(private http: HttpClient, private fb: FormBuilder) {
    this.facultyForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      skills: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.loadFaculties();
  }

  loadFaculties(skill: string = '') {
    const url = skill ? `${this.apiUrl}?skill=${skill}` : this.apiUrl;
    this.http.get<any[]>(url).subscribe(data => this.faculties = data);
  }

  onSubmit() {
    if (this.facultyForm.valid) {
      const val = this.facultyForm.value;
      const payload = {
        ...val,
        skills: val.skills.split(',').map((s: string) => s.trim())
      };

      if (this.editMode && this.currentFacultyId) {
        this.http.put(`${this.apiUrl}/${this.currentFacultyId}`, payload).subscribe(() => {
          this.loadFaculties();
          this.resetForm();
        });
      } else {
        this.http.post(this.apiUrl, payload).subscribe(() => {
          this.loadFaculties();
          this.resetForm();
        });
      }
    }
  }

  editFaculty(faculty: any) {
    this.editMode = true;
    this.currentFacultyId = faculty._id;
    this.facultyForm.patchValue({
      name: faculty.name,
      email: faculty.email,
      skills: faculty.skills.join(', ')
    });
  }

  deleteFaculty(id: string) {
    if (confirm('Are you sure you want to delete this faculty?')) {
      this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => this.loadFaculties());
    }
  }

  onSearch(event: any) {
    this.loadFaculties(event.target.value);
  }

  resetForm() {
    this.facultyForm.reset();
    this.editMode = false;
    this.currentFacultyId = null;
  }
}
