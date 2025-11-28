import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CourseListComponent } from './courses/course-list/course-list.component';
import { FacultyListComponent } from './faculties/faculty-list/faculty-list.component';
import { ProgramListComponent } from './programs/program-list/program-list.component';
import { ReportComponent } from './reports/report/report.component';

export const COORDINATOR_ROUTES: Routes = [
    { path: '', component: DashboardComponent },
    { path: 'courses', component: CourseListComponent },
    { path: 'faculties', component: FacultyListComponent },
    { path: 'programs', component: ProgramListComponent },
    { path: 'reports', component: ReportComponent },
    { path: 'enrollments', loadComponent: () => import('./enrollments/enrollment-list/enrollment-list.component').then(m => m.EnrollmentListComponent) }
];
