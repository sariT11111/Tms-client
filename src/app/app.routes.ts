import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./features/login/login')
        .then(m => m.Login)
  },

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
  path: 'course-management',
  loadComponent: () =>
    import('./features/course-management/course-management')
      .then(m => m.CourseManagement)
},
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];