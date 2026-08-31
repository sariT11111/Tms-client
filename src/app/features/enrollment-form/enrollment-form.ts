import { Component, inject } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  EnrollmentService
} from '../../services/enrollment';

@Component({
  selector: 'app-enrollment-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './enrollment-form.html',
  styleUrl: './enrollment-form.scss'
})
export class EnrollmentFormComponent {

  private fb = inject(FormBuilder);
  private enrollmentService = inject(EnrollmentService);

  enrollmentForm = this.fb.group({
    studentId: [
      '',
      [
        Validators.required,
        Validators.pattern(/^\d+$/)
      ]
    ],

    courseId: ['', Validators.required],

    term: ['2026-1', Validators.required],

    notes: [''],

    backupCourses: this.fb.array([])
  });

  submitting = false;
  successMessage = '';
  errorMessage = '';

  get backupCourses(): FormArray {
    return this.enrollmentForm.get('backupCourses') as FormArray;
  }

  addBackupCourse() {
    this.backupCourses.push(
      this.fb.control('', Validators.required)
    );
  }

  removeBackupCourse(index: number) {
    this.backupCourses.removeAt(index);
  }

  submit() {
    if (this.enrollmentForm.invalid) {
      this.enrollmentForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    const formValue = this.enrollmentForm.value;

    const request = {
      studentId: Number(formValue.studentId),
      courseCode: formValue.courseId!
    };

    this.enrollmentService.createEnrollment(request).subscribe({
      next: (response) => {
        console.log('Enrollment created:', response);

        this.successMessage =
          `Successfully enrolled in ${response.courseCode} - ${response.courseName}`;

        this.submitting = false;
      },

      error: (error) => {
        console.error('Enrollment failed:', error);

        this.errorMessage =
          error.error?.message ?? 'Enrollment failed. Please try again.';

        this.submitting = false;
      }
    });
  }
}