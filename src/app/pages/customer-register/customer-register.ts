import { CommonModule }
from '@angular/common';

import { HttpClient }
from '@angular/common/http';

import { Component }
from '@angular/core';

import { FormsModule }
from '@angular/forms';

import { RouterLink }
from '@angular/router';

import Swal from 'sweetalert2';

@Component({

  selector: 'app-customer-register',

  standalone: true,

  imports: [

    CommonModule,

    FormsModule,

RouterLink

  ],

  templateUrl:
  './customer-register.html',

  styleUrls:
  ['./customer-register.css']

})

export class CustomerRegister {

  customer = {

    name: '',

    email: '',

    password: ''

  };

  constructor(
    private http: HttpClient
  ) {}

  register()
  {
      this.http.post(

        'http://localhost:5258/api/CustomerAuth/register',

        this.customer

      ).subscribe({

        next: (res) => {

          console.log(res);

          Swal.fire({

            icon: 'success',

            title:
            'Registration Success 😎'

          });

        },

        error: (err) => {

          console.log(err);

          Swal.fire({

            icon: 'error',

            title:
            'Email already exists'

          });

        }

      });
  }

}