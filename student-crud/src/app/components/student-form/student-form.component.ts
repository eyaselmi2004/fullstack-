import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

// Validator custom : l'étudiant doit avoir au moins 20 ans
function ageValidator(control: AbstractControl) {
  if (!control.value) return null;
  const birth = new Date(control.value);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age < 20 ? { underAge: true } : null;
}

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {

  form!: FormGroup;
  isEdit = false;
  id!: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private service: StudentService
  ) {
    console.log('✅ StudentFormComponent constructor');
  }

  ngOnInit(): void {
    console.log('✅ ngOnInit called');
    
    this.form = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      birthDate: ['', [Validators.required, ageValidator]]
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      this.isEdit = true;
      console.log('📝 Edit mode - ID:', this.id);
      
      this.service.getById(this.id).subscribe({
        next: (student) => {
          console.log('✅ Student loaded:', student);
          if (student.birthDate) {
            const date = new Date(student.birthDate);
            const formattedDate = date.toISOString().split('T')[0];
            this.form.patchValue({
              ...student,
              birthDate: formattedDate
            });
          } else {
            this.form.patchValue(student);
          }
        },
        error: (err) => {
          console.error('❌ Error loading student:', err);
          alert('Error loading student data');
        }
      });
    } else {
      console.log('➕ Add mode');
    }
  }

  onSubmit(): void {
    console.log('🚀 onSubmit called!');
    console.log('Form valid?', this.form.valid);
    console.log('Form values:', this.form.value);
    
    if (this.form.invalid) {
      console.log('⚠️ Form is invalid');
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
      return;
    }

    const student: Student = this.form.value;
    console.log('📤 Submitting student:', student);

    if (this.isEdit) {
      console.log('📝 Updating student ID:', this.id);
      this.service.update(this.id, student).subscribe({
        next: () => {
          console.log('✅ Student updated successfully');
          this.router.navigate(['/']);
        },
        error: (err) => {
          console.error('❌ Error updating student:', err);
          alert('Error updating student. Please check console.');
        }
      });
    } else {
      console.log('➕ Creating new student');
      this.service.create(student).subscribe({
        next: (response) => {
          console.log('✅ Student created successfully:', response);
          this.router.navigate(['/']);
        },
        error: (err) => {
          console.error('❌ Error creating student:', err);
          alert('Error creating student. Please check console.');
        }
      });
    }
  }

  onCancel(): void {
    console.log('🚫 Cancel clicked');
    if (this.form.dirty) {
      if (confirm('You have unsaved changes. Are you sure you want to cancel?')) {
        this.router.navigate(['/']);
      }
    } else {
      this.router.navigate(['/']);
    }
  }
}