import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Course } from '../models/course.model';

export interface CoursesResponse {
  items: Course[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private http = inject(HttpClient);

  private baseUrl = 'http://localhost:5000/api/v1';

  getCourses(): Observable<CoursesResponse> {
    return this.http.get<CoursesResponse>(
      `${this.baseUrl}/courses?page=1&pageSize=20`
    );
  }
}