import { Component, inject, signal } from '@angular/core';
import { Course } from '../../models/course.model';
import { CourseCardComponent } from '../../ui/course-card/course-card';
import { ApiService } from '../../services/api';
import { EnrollmentService } from '../../services/enrollment';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CourseCardComponent],
  templateUrl: './student-dashboard.html',
  styleUrl: './student-dashboard.scss'
})
export class StudentDashboard {

  private api = inject(ApiService);
  private enrollmentService = inject(EnrollmentService);

  studentName = signal('Liya Kebede');

  // Temporary student ID.
  // We will later get this from authentication/login.
  studentId = 1;

  courses = signal<Course[]>([]);

  lastEnrollment: Course | null = null;

  enrollmentMessage = signal('');
  enrollmentError = signal('');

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

    this.enrollmentMessage.set('');
    this.enrollmentError.set('');

    this.enrollmentService.createEnrollment({
      studentId: this.studentId,
      courseCode: course.code
    }).subscribe({

      next: response => {

        console.log('ENROLLMENT CREATED:', response);

        this.lastEnrollment = course;

        this.enrollmentMessage.set(
          `Successfully enrolled in ${course.code} - ${course.title}`
        );

        // Increase displayed enrollment count
        this.courses.update(courses =>
          courses.map(c =>
            c.id === course.id
              ? {
                  ...c,
                  enrollmentCount: c.enrollmentCount + 1
                }
              : c
          )
        );
      },

      error: error => {

        console.error('ENROLLMENT FAILED:', error);

        this.enrollmentError.set(
          error.error?.message ?? 'Failed to enroll in this course.'
        );
      }

    });
  }
}