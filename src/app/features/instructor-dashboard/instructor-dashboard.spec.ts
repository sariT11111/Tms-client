import {
  AfterViewInit,
  Component,
  effect,
  inject,
  ViewChild
} from '@angular/core';

import {
  MatTableDataSource,
  MatTableModule
} from '@angular/material/table';

import {
  MatPaginator,
  MatPaginatorModule
} from '@angular/material/paginator';

import {
  MatSort,
  MatSortModule
} from '@angular/material/sort';

import {
  EnrollmentResponse,
  EnrollmentService
} from '../../services/enrollment';

import { Enrollment } from '../../models/enrollment.model';

import { EnrollmentStore } from '../../store/enrollment.store';

import { AnalyticsChart } from '../../ui/analytics-chart/analytics-chart';

import { EnrollmentHubService } from '../../services/enrollment-hub';

@Component({
  selector: 'app-instructor-dashboard',
  imports: [
    AnalyticsChart,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule
  ],
  templateUrl: './instructor-dashboard.html',
  styleUrl: './instructor-dashboard.scss'
})
export class InstructorDashboard implements AfterViewInit {

  private readonly enrollmentStore =
    inject(EnrollmentStore);

  private readonly enrollmentService =
    inject(EnrollmentService);

  private readonly enrollmentHub =
    inject(EnrollmentHubService);

  displayedColumns = [
    'studentName',
    'courseName',
    'status',
    'actions'
  ];

  dataSource =
    new MatTableDataSource<Enrollment>([]);

  @ViewChild(MatPaginator)
  paginator!: MatPaginator;

  @ViewChild(MatSort)
  sort!: MatSort;

  constructor() {

    /*
     * Keep the Material table synchronized
     * with the EnrollmentStore.
     */
    effect(() => {
      this.dataSource.data =
        this.enrollmentStore.entities();
    });

    /*
     * Load existing enrollments.
     */
    this.loadEnrollments();

    /*
     * Connect to SignalR.
     *
     * When the server broadcasts StatusUpdated,
     * EnrollmentHubService updates EnrollmentStore.
     */
    this.enrollmentHub.connect().catch(error => {
      console.error(
        'SignalR connection failed:',
        error
      );
    });
  }

  loadEnrollments() {

    this.enrollmentService
      .getEnrollments()
      .subscribe({

        next: (
          enrollments: EnrollmentResponse[]
        ) => {

          const tableEnrollments: Enrollment[] =
            enrollments.map(enrollment => ({

              id: String(enrollment.id),

              studentId:
                enrollment.studentId,

              studentName:
                enrollment.studentName,

              courseId:
                enrollment.courseId,

              courseName:
                enrollment.courseName,

              /*
               * The backend currently does not have
               * a Status column.
               *
               * Therefore every newly loaded enrollment
               * starts as Pending in the frontend.
               */
              status: 'Pending',

              enrolledAt:
                enrollment.enrolledAt
            }));

          this.enrollmentStore
            .setEnrollments(tableEnrollments);
        },

        error: error => {

          console.error(
            'Failed to load enrollments:',
            error
          );
        }
      });
  }

  approve(enrollment: Enrollment) {

    console.log(
      'Approving enrollment:',
      enrollment
    );

    this.enrollmentService
      .approveEnrollment(Number(enrollment.id))
      .subscribe({

        next: response => {

          console.log(
            'Approval request successful:',
            response
          );

          /*
           * IMPORTANT:
           *
           * We do NOT manually change the status here.
           *
           * The backend sends the SignalR event:
           *
           * StatusUpdated
           *
           * EnrollmentHubService receives that event
           * and calls EnrollmentStore.updateStatus().
           */
        },

        error: error => {

          console.error(
            'Approval failed:',
            error
          );
        }
      });
  }

  ngAfterViewInit() {

    this.dataSource.paginator =
      this.paginator;

    this.dataSource.sort =
      this.sort;
  }
}