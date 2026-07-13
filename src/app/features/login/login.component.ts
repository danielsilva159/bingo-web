import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  private fb = inject(FormBuilder);

  constructor(
    private route: Router,
    private authService: AuthService,
  ) {}

  loading = false;

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  login() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { email, password } = this.form.value;
    this.loading = true;

    this.authService.login(email!, password!).subscribe({
      next: (data) => {
        console.log('data: ', data);
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        throw new Error('Erro ao fazer o login', error);
      },
    });

    // TODO:
    // this.authService.login(this.form.getRawValue()).subscribe(...)
  }

  register() {
    this.route.navigate(['/register']);
  }
}
