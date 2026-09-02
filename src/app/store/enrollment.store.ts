import {
  computed,
  Injectable,
  signal
} from '@angular/core';

import { Enrollment } from '../models/enrollment.model';

@Injectable({
  providedIn: 'root'
})
export class EnrollmentStore {

  private readonly _enrollments =
    signal<Enrollment[]>([]);

  readonly entities =
    this._enrollments.asReadonly();

  readonly pendingCount =
    computed(() =>
      this._enrollments()
        .filter(e => e.status === 'Pending')
        .length
    );

  setEnrollments(
    enrollments: Enrollment[]
  ) {
    this._enrollments.set(enrollments);
  }

  addEnrollment(
    enrollment: Enrollment
  ) {
    this._enrollments.update(
      items => [
        ...items,
        enrollment
      ]
    );
  }

  updateStatus(
    id: string,
    status: Enrollment['status']
  ) {

    this._enrollments.update(
      items =>
        items.map(enrollment =>
          enrollment.id === id
            ? {
                ...enrollment,
                status
              }
            : enrollment
        )
    );
  }
}