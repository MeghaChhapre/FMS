import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    {
        path: 'coordinator',
        loadChildren: () => import('./features/coordinator/coordinator.routes').then(m => m.COORDINATOR_ROUTES),
        canActivate: [authGuard],
        data: { roles: ['COORDINATOR'] }
    },
    {
        path: 'participant',
        loadChildren: () => import('./features/participant/participant.routes').then(m => m.PARTICIPANT_ROUTES),
        canActivate: [authGuard],
        data: { roles: ['PARTICIPANT'] }
    },
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: '**', redirectTo: '/login' }
];
