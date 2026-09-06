import { inject } from '@angular/core';
import {
  signalStore,
  withMethods
} from '@ngrx/signals';

import {
  withEntities,
  setAllEntities,
  removeEntity
} from '@ngrx/signals/entities';

import { patchState } from '@ngrx/signals';
import { EMPTY } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { Course } from '../models/course.model';
import { CourseService } from '../services/course.service';

export const CourseStore = signalStore(
  { providedIn: 'root' },

  withEntities<Course>(),

  withMethods((store, svc = inject(CourseService)) => ({

    loadCourses() {
      svc.getAll().subscribe({
        next: courses => {
          patchState(
            store,
            setAllEntities(courses, {
              selectId: course => course.id
            })
          );
        }
      });
    },

    deleteCourse(id: number) {

      // Save the current state BEFORE removing the course
      const previousSnapshot = store.entities();

      // Optimistically remove it immediately
      patchState(
        store,
        removeEntity(id)
      );

      // Ask the API to delete it
      svc.delete(id).pipe(

        catchError(err => {

          // API rejected the deletion → rollback
          patchState(
            store,
            setAllEntities(previousSnapshot, {
              selectId: course => course.id
            })
          );

          console.error(
            'Cannot delete course: active student enrollments exist.',
            err
          );

          return EMPTY;
        })

      ).subscribe();
    }

  }))
);