import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.css']
})
export class CourseListComponent implements OnInit {
  courses: any[] = [];
  courseForm: FormGroup;
  apiUrl = 'http://localhost:5000/api/courses';
  editMode = false;
  currentCourseId: string | null = null;

  constructor(private http: HttpClient, private fb: FormBuilder) {
    this.courseForm = this.fb.group({
      code: ['', Validators.required],
      title: ['', Validators.required],
      description: ['', Validators.required],
      duration: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.loadCourses();
  }

  loadCourses() {
    this.http.get<any[]>(this.apiUrl).subscribe(data => this.courses = data);
  }

  onSubmit() {
    if (this.courseForm.valid) {
      if (this.editMode && this.currentCourseId) {
        this.http.put(`${this.apiUrl}/${this.currentCourseId}`, this.courseForm.value).subscribe(() => {
          this.loadCourses();
          this.resetForm();
        });
      } else {
        this.http.post(this.apiUrl, this.courseForm.value).subscribe(() => {
          this.loadCourses();
          this.resetForm();
        });
      }
    }
  }

  editCourse(course: any) {
    this.editMode = true;
    this.currentCourseId = course._id;
    this.courseForm.patchValue({
      code: course.code,
      title: course.title,
      description: course.description,
      duration: course.duration
    });
  }

  deleteCourse(id: string) {
    if (confirm('Are you sure you want to delete this course?')) {
      this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => this.loadCourses());
    }
  }

  resetForm() {
    this.courseForm.reset();
    this.editMode = false;
    this.currentCourseId = null;
  }
}
