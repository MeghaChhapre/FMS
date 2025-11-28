import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { EnrollmentComponent } from './enrollment/enrollment.component';
import { FeedbackFormComponent } from './feedback/feedback-form/feedback-form.component';

export const PARTICIPANT_ROUTES: Routes = [
    { path: '', component: DashboardComponent },
    { path: 'enroll', component: EnrollmentComponent },
    { path: 'feedback/:id', component: FeedbackFormComponent }
];
