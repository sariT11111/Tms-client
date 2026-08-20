import { Component, signal, computed } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = signal('TMS Client');

  studentCount = signal(25);
  courseCount = signal(10);

  totalRecords = computed(() =>
    this.studentCount() + this.courseCount()
  );

  addStudent() {
    this.studentCount.update(count => count + 1);
  }

  addCourse() {
    this.courseCount.update(count => count + 1);
  }
}