import { Component, signal } from '@angular/core';
import { Course } from '../../models/course.model';
import { CourseCardComponent } from '../../ui/course-card/course-card';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CourseCardComponent],
  templateUrl: './student-dashboard.html',
  styleUrl: './student-dashboard.scss'
})
export class StudentDashboard {

  studentName = signal('Liya Kebede');

  courses: Course[] = [
    {
      id: 1,
      code: 'CS-101',
      title: 'Introduction to Programming',
      maxCapacity: 30,
      enrollmentCount: 25
    },
    {
      id: 2,
      code: 'CS-201',
      title: 'Web Development',
      maxCapacity: 25,
      enrollmentCount: 20
    },
    {
      id: 3,
      code: 'CS-301',
      title: 'Database Systems',
      maxCapacity: 20,
      enrollmentCount: 18
    }
  ];

  lastEnrollment: Course | null = null;

  onEnroll(course: Course) {
    this.lastEnrollment = course;
  }
}