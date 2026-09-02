import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CreateEnrollmentRequest {
  studentId: number;
  courseCode: string;
}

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

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5000/api/v1/enrollments';

  createEnrollment(
  request: CreateEnrollmentRequest
): Observable<EnrollmentResponse> {
  return this.http.post<EnrollmentResponse>(
    this.apiUrl,
    request
  );
}

getEnrollments(): Observable<EnrollmentResponse[]> {
  return this.http.get<EnrollmentResponse[]>(this.apiUrl);
}
}