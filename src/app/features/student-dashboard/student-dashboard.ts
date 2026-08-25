import { Component, inject, signal } from '@angular/core';
import { Course } from '../../models/course.model';
import { CourseCardComponent } from '../../ui/course-card/course-card';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CourseCardComponent],
  templateUrl: './student-dashboard.html',
  styleUrl: './student-dashboard.scss'
})
export class StudentDashboard {

  private api = inject(ApiService);

  studentName = signal('Liya Kebede');

  courses = signal<Course[]>([]);

  lastEnrollment: Course | null = null;

 ngOnInit() {
  this.api.getCourses().subscribe({
    next: response => {
      console.log('COURSES FROM API:', response);
      this.courses.set(response.items);
    },
    error: error => {
      console.error('Failed to load courses:', error);
    }
  });
}

  onEnroll(course: Course) {
    this.lastEnrollment = course;
  }
}