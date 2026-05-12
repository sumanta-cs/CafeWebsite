import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { HttpClientModule }
from '@angular/common/http';

import { HttpClient }
from '@angular/common/http';

import { Router }
from '@angular/router';

import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  username = '';

  password = '';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  login()
  {
      const data = {

        username: this.username,

        password: this.password

      };

      this.http.post(
        'http://localhost:5258/api/auth/login',
        data
      )
      .subscribe({

        next: (res: any) => {

          localStorage.setItem(
            'token',
            res.token
          );
         this.router.navigate(['/admin']
);

          Swal.fire({

            icon: 'success',
            title: 'Login Success'

          });

          this.router.navigate(['/admin']);
        },

        error: () => {

          Swal.fire({

            icon: 'error',
            title: 'Invalid Credentials'

          });

        }

      });
  }
}