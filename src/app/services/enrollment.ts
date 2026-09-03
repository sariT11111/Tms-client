import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface EnrollmentResponse {
  id: number;
  studentId: number;
  studentName: string;
  courseId: number;
  courseCode: string;
  courseName: string;
  grade: number | null;
  enrolledAt: string;
  isArchived: boolean;
}

export interface CreateEnrollmentRequest {
  studentId: number;
  courseCode: string;
}

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {

  private readonly http = inject(HttpClient);

  private baseUrl = environment.apiUrl;

  // Get all enrollments
  getEnrollments(): Observable<EnrollmentResponse[]> {
    return this.http.get<EnrollmentResponse[]>(
      `${this.baseUrl}/enrollments`
    );
  }

  // Create a new enrollment
  createEnrollment(
    request: CreateEnrollmentRequest
  ): Observable<EnrollmentResponse> {

    return this.http.post<EnrollmentResponse>(
      `${this.baseUrl}/enrollments`,
      request
    );
  }

  // Approve an enrollment
  approveEnrollment(
    id: number
  ): Observable<{ id: number; status: string }> {

    return this.http.post<{ id: number; status: string }>(
      `${this.baseUrl}/enrollments/${id}/approve`,
      {}
    );
  }
}