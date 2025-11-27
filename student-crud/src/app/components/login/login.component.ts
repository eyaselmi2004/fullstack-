import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  form!: FormGroup;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // Création du formulaire réactif
    this.form = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    // Appel au backend pour login
    this.auth.login(this.form.value).subscribe({
      next: res => {
        // Sauvegarde du token JWT
        this.auth.saveToken(res.token);
        // Navigation vers la page principale (liste des étudiants)
        this.router.navigate(['/']);
      },
      error: err => {
        console.error(err);
        this.errorMessage = 'Identifiants invalides';
      }
    });
  }
}
