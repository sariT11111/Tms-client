import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { Course } from '../models/course.model';

interface PagedResponse<T> {
  items: T[];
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
export class CourseService {

  private readonly apiUrl = '/api/v1/courses';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Course[]> {
    return this.http
      .get<PagedResponse<Course>>(this.apiUrl)
      .pipe(
        map(response => response.items)
      );
  }

  getById(id: number): Observable<Course> {
    return this.http.get<Course>(`${this.apiUrl}/${id}`);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}