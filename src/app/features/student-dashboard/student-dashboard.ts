import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './student-dashboard.html',
  styleUrl: './student-dashboard.scss'
})
export class StudentDashboard {

  studentName = signal('Liya Kebede');

  earnedCredits = signal(45);

  graduationStatus = computed(() =>
    this.earnedCredits() >= 120
      ? 'Graduated'
      : 'In Progress'
  );

  registerForClass() {
    this.earnedCredits.update(
      credits => credits + 3
    );
  }
}