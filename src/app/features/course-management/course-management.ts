import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CourseStore } from '../../store/course.store';

@Component({
  selector: 'app-course-management',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-management.html',
  styleUrl: './course-management.scss'
})
export class CourseManagement implements OnInit {

  readonly courseStore = inject(CourseStore);

  ngOnInit(): void {
    this.courseStore.loadCourses();
  }

  deleteCourse(id: number): void {
    this.courseStore.deleteCourse(id);
  }
}