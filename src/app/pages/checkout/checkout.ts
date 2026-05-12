import { CommonModule } from '@angular/common';

import { HttpClient }
from '@angular/common/http';

import {

  Component,

  OnInit

} from '@angular/core';

import { FormsModule }
from '@angular/forms';

import { Router }
from '@angular/router';

import Swal from 'sweetalert2';
declare var Razorpay: any;

@Component({

  selector: 'app-checkout',

  standalone: true,

  imports: [

    FormsModule,

    CommonModule

  ],

  templateUrl: './checkout.html',

  styleUrl: './checkout.css',

})

export class Checkout
implements OnInit
{
  
  customer =
  {
    name: '',

    phone: '',

    address: ''
  };

  cartItems: any[] = [];

  total = 0;

  isProcessing = false;

  constructor(

    private http: HttpClient,

    private router: Router

  ) {}

  ngOnInit()
  {
      const data =
      sessionStorage.getItem('cart');

      if(data)
      {
          this.cartItems =
          JSON.parse(data);

          /* TOTAL WITH DISCOUNT */

          this.total =
          this.cartItems.reduce(

            (sum: number, item: any) =>

            sum +

            (
              (
                item.price -

                (
                  item.price *
                  (item.discountPercent || 0)
                  / 100
                )
              )

              * item.quantity
            ),

            0
          );
      }

      /* EMPTY CART */

      if(this.cartItems.length === 0)
      {
          this.router.navigate(
            ['/menu']
          );
      }
  }

  /* PAYMENT FLOW */

  
     placeOrder()
{
    if(
      this.customer.name === '' ||
      this.customer.phone === '' ||
      this.customer.address === ''
    )
    {
        Swal.fire({

          icon: 'warning',

          title: 'Required',

          text: 'Please Fill All Details'

        });

        return;
    }
this.isProcessing = true;
    const options =
    {
        key: 'rzp_test_SoWoGHNRcz7rLC',

        amount: this.total * 100,

        currency: 'INR',

        name: 'CafeUI',

        description: 'Cafe Order Payment',

        image:
'https://cdn-icons-png.flaticon.com/512/1046/1046784.png',

        handler: (response: any) =>
        {
            console.log(response);

            Swal.fire({

              icon: 'success',

              title: 'Payment Success 😎',

              text:
              'Payment ID: '
              +
              response.razorpay_payment_id

            });

            this.saveOrder();
        },
        modal:
        {
            ondismiss: () =>
            {
                this.isProcessing = false;
            }
        },

        prefill:
        {
            name:
            this.customer.name,

            contact:
            this.customer.phone
        },

        theme:
        {
            color: '#6f4e37'
        }
    };

    const rzp =
    new Razorpay(options);

    rzp.open();

  }

  /* SAVE ORDER */

  saveOrder()
  {
      const cartItems =
      JSON.parse(

        sessionStorage.getItem('cart')
        || '[]'
      );

      const orderData =
      {
          customerName:
          this.customer.name,

          phoneNumber:
          this.customer.phone,

          address:
          this.customer.address,

          totalAmount:
          cartItems.reduce(

            (sum: number, item: any) =>

            sum +

            (
              (
                item.price -

                (
                  item.price *
                  (item.discountPercent || 0)
                  / 100
                )
              )

              * item.quantity
            ),

            0
          ),

          orderItems:
          cartItems.map((item: any) => ({

              productId:
              item.id,

              quantity:
              item.quantity,

              price:

              item.price -

              (
                item.price *
                (item.discountPercent || 0)
                / 100
              )

          }))
      };

      console.log(orderData);

      this.http.post(

        'http://localhost:5258/api/orders',

        orderData

      ).subscribe({

        next: () =>
        {
            sessionStorage.removeItem(
              'cart'
            );

            this.customer = {

              name: '',

              phone: '',

              address: ''
            };

            this.cartItems = [];

            this.total = 0;

            this.isProcessing = false;

            setTimeout(() =>
            {
                window.location.href = '/';
            }, 500);
        },

        error: (err) =>
        {
            console.log(err);

            this.isProcessing = false;
        }
      });
  }
}