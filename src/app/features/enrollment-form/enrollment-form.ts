import { Component, inject } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-enrollment-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './enrollment-form.html',
  styleUrl: './enrollment-form.scss'
})
export class EnrollmentFormComponent {

  private fb = inject(FormBuilder);

  enrollmentForm = this.fb.group({
    studentId: [
      '',
      [
        Validators.required,
        Validators.pattern(/^STU-\d{4}$/)
      ]
    ],

    courseId: ['', Validators.required],

    term: ['2026-1', Validators.required],

    notes: [''],

    backupCourses: this.fb.array([])
  });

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

    console.log('Enrollment submitted:', this.enrollmentForm.value);
  }
}