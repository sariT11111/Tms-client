import {
  AfterViewInit,
  Component,
  effect,
  inject,
  ViewChild
} from '@angular/core';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';

import {
  EnrollmentResponse,
  EnrollmentService
} from '../../services/enrollment';

import { Enrollment } from '../../models/enrollment.model';
import { EnrollmentStore } from '../../store/enrollment.store';

import { AnalyticsChart } from '../../ui/analytics-chart/analytics-chart';

@Component({
  selector: 'app-instructor-dashboard',
  imports: [
    AnalyticsChart,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule
  ],
  templateUrl: './instructor-dashboard.html',
  styleUrl: './instructor-dashboard.scss',
})
export class InstructorDashboard implements AfterViewInit {

  // Services
  private readonly enrollmentStore = inject(EnrollmentStore);
  private readonly enrollmentService = inject(EnrollmentService);

  // Table columns
  displayedColumns = [
    'studentName',
    'courseName',
    'status',
    'actions'
  ];

  // Material table data
  dataSource = new MatTableDataSource<Enrollment>([]);

  // Paginator
  @ViewChild(MatPaginator)
  paginator!: MatPaginator;

  // Sort
  @ViewChild(MatSort)
  sort!: MatSort;

  constructor() {

    // Keep Material table synchronized with the store
    effect(() => {
      this.dataSource.data = this.enrollmentStore.entities();
    });

    // Load enrollments when dashboard starts
    this.loadEnrollments();
  }

  // Load enrollment data from the API
  loadEnrollments() {

    this.enrollmentService.getEnrollments().subscribe({

      next: (enrollments: EnrollmentResponse[]) => {

        const tableEnrollments: Enrollment[] = enrollments.map(
          enrollment => ({
            id: String(enrollment.id),
            studentId: enrollment.studentId,
            studentName: enrollment.studentName,
            courseId: enrollment.courseId,
            courseName: enrollment.courseName,

            // Backend currently does not return status.
            // For this lab, display new records as Pending.
            status: 'Pending',

            enrolledAt: enrollment.enrolledAt
          })
        );

        this.enrollmentStore.setEnrollments(tableEnrollments);
      },

      error: error => {
        console.error('Failed to load enrollments:', error);
      }

    });
  }

  ngAfterViewInit() {

    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

  }

  approve(enrollment: Enrollment) {

    console.log('Approve enrollment:', enrollment);

  }
}