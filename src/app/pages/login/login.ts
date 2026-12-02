import { HttpClient } from '@angular/common/http';
import { Component,inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment.development';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  logincredentials:any = {
    userName: '',
    password: ''
  };

  private http= inject(HttpClient);
  private router= inject(Router);

  login() {
    this.http.post(environment.API_URL+ "/login", this.logincredentials).subscribe({
      next: (response: any) => {
        if(response) {
          if(response.result) {
            this.router.navigate(['admin/dashboard']);
          } else {
            alert('Invalid username or password');
          }
        }  
      },
      error: (error) => {
        console.error('Login failed:', error);
      }
    });
  }
}
