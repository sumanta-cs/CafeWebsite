import { CommonModule } from '@angular/common';

import { HttpClient } from '@angular/common/http';

import {  Component, OnInit, ChangeDetectorRef } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { AdminSidebar } from "../../shared/admin-sidebar/admin-sidebar";

@Component({

  selector: 'app-orders',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    AdminSidebar
],

  templateUrl: './orders.html',

  styleUrls: ['./orders.css']

})

export class Orders implements OnInit {

  orders: any[] = [];
currentPage = 1;

itemsPerPage = 6;
  constructor(

    private http: HttpClient,

    private cd: ChangeDetectorRef

  ) {}

  ngOnInit(): void {

    this.loadOrders();

  }
  get paginatedOrders()
{
    const start =

    (this.currentPage - 1)
    *
    this.itemsPerPage;

    const end =
    start +
    this.itemsPerPage;

    return this.orders.slice(
      start,
      end
    );
}

nextPage()
{
    if(
      this.currentPage
      <
      Math.ceil(
        this.orders.length
        /
        this.itemsPerPage
      )
    )
    {
        this.currentPage++;
    }
}

prevPage()
{
    if(this.currentPage > 1)
    {
        this.currentPage--;
    }
}

  loadOrders()
  {
    this.http.get<any[]>(

      'http://localhost:5258/api/orders'

    ).subscribe({

      next: (res) => {

        console.log(res);

        this.orders = res;

        this.cd.detectChanges();

      },

      error: (err) => {

        console.log(err);

      }

    });
  }

  updateStatus(order: any)
  {
    const updatedOrder = {

      id: order.id,

      customerName: order.customerName,

      phoneNumber: order.phoneNumber,

      address: order.address,

      totalAmount: order.totalAmount,

      orderDate: order.orderDate,

      status: order.status,

      orderItems: order.orderItems

    };

    this.http.put(

      `http://localhost:5258/api/orders/${order.id}`,

      updatedOrder

    ).subscribe({

      next: (res) => {

        console.log(res);

        alert('Status Updated Successfully');

        this.loadOrders();

      },

      error: (err) => {

        console.log(err);

      }

    });
  }

}