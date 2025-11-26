import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-students-list',
  templateUrl: './students-list.component.html',
  styleUrls: ['./students-list.component.scss']
})
export class StudentsListComponent implements OnInit {

  students: Student[] = [];

  constructor(
    private service: StudentService,
    private router: Router
  ) {
    console.log('✅ StudentsListComponent constructor called');
  }

  ngOnInit(): void {
    console.log('✅ ngOnInit - Loading students...');
    this.loadStudents();
  }

  loadStudents(): void {
    this.service.getAll().subscribe({
      next: (data) => {
        console.log('✅ Students loaded:', data);
        this.students = data;
      },
      error: (err) => {
        console.error('❌ Error loading students:', err);
        alert('Error loading students. Please check if backend is running.');
      }
    });
  }

  goToAdd(): void {
    console.log('➕ Navigating to Add Student');
    this.router.navigate(['/add']);
  }

  goToEdit(id: number): void {
    console.log('📝 Navigating to Edit Student ID:', id);
    this.router.navigate(['/edit', id]);
  }

  delete(id: number): void {
    console.log('🗑️ Delete requested for ID:', id);
    
    if (confirm('Are you sure you want to delete this student?')) {
      this.service.delete(id).subscribe({
        next: () => {
          console.log('✅ Student deleted successfully');
          this.loadStudents();
        },
        error: (err) => {
          console.error('❌ Error deleting student:', err);
          alert('Error deleting student. Please try again.');
        }
      });
    } else {
      console.log('🚫 Delete cancelled by user');
    }
  }

  getCurrentYear(): number {
    return new Date().getFullYear();
  }
}