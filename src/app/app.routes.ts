import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/student-dashboard/student-dashboard')
        .then(m => m.StudentDashboard)
  },
  {
    path: 'courses/:id',
    loadComponent: () =>
      import('./features/course-detail/course-detail')
        .then(m => m.CourseDetailComponent)
  },
  {
    path: 'enrollment',
    loadComponent: () =>
      import('./features/enrollment-form/enrollment-form')
        .then(m => m.EnrollmentFormComponent)
  },
  {
    path: 'instructor',
    loadComponent: () =>
      import('./features/instructor-dashboard/instructor-dashboard')
        .then(m => m.InstructorDashboard)
  },
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  }
];