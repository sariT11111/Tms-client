/**
 * A course returned by the TMS API.
 */
export interface Course {
  id: number;
  code: string;
  title: string;
  maxCapacity: number;
  enrollmentCount: number;
}

/**
 * Response returned when getting a paged list of courses.
 */
export interface PagedResponse<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
}

/**
 * A link included in course details.
 */
export interface CourseLink {
  href: string;
  rel: string;
  method: string;
}

/**
 * Detailed course information.
 */
export interface CourseDetail extends Course {
  links: readonly CourseLink[];
}