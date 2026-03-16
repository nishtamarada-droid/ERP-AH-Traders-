import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../../core/auth.service';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.scss'
})
export class UserManagementComponent implements OnInit {
  users: any[] = [];
  form: FormGroup;
  showForm = false;
  successMsg = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    public auth: AuthService
  ) {
    this.form = this.fb.group({
      fullName: ['', Validators.required],
      username: ['', Validators.required],
      password: ['', Validators.required],
      role: ['User', Validators.required]
    });
  }

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.http.get<any[]>('http://localhost:5000/api/auth/users').subscribe(u => this.users = u);
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.http.post('http://localhost:5000/api/auth/users', this.form.value).subscribe(() => {
      this.successMsg = 'User added successfully!';
      this.form.reset({ role: 'User' });
      this.showForm = false;
      this.loadUsers();
      setTimeout(() => this.successMsg = '', 3000);
    });
  }
}
