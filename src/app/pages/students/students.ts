import { Component } from '@angular/core';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [],
  templateUrl: './students.html',
  styleUrl: './students.scss'
})
export class Students {
  students = [
    { id: 1, name: 'Abel' },
    { id: 2, name: 'Sara' },
    { id: 3, name: 'Meron' }
  ];
}