import { CommonModule }
from '@angular/common';

import { HttpClient }
from '@angular/common/http';

import { Component }
from '@angular/core';

import { FormsModule }
from '@angular/forms';

@Component({

  selector: 'app-track-order',

  standalone: true,

  imports: [

    CommonModule,

    FormsModule

  ],

  templateUrl: './track-order.html',

  styleUrls: ['./track-order.css']

})

export class TrackOrder {

  phoneNumber = '';

  orders: any[] = [];

  constructor(
    private http: HttpClient
  ) {}

  searchOrders()
  {
      this.http.get<any[]>(

        `http://localhost:5258/api/orders/track/${this.phoneNumber}`

      ).subscribe({

        next: (res) => {

          console.log(res);

          this.orders = res;

        },

        error: (err) => {

          console.log(err);

        }

      });
  }

}