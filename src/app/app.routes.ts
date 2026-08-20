import { Routes } from '@angular/router';
import { Students } from './pages/students/students';
import { StudentDashboard } from './features/student-dashboard/student-dashboard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: StudentDashboard
  },
  {
    path: 'students',
    component: Students
  }
];