import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Cart {

  cartItems: any[] = [];

  constructor() {

    const data = sessionStorage.getItem('cart');

    if (data) {

      this.cartItems = JSON.parse(data);

    }
  }


  addToCart(product: any) {

    const existingProduct =
      this.cartItems.find(x => x.id === product.id);

    if (existingProduct) {

      existingProduct.quantity += 1;

    }
    else {

      this.cartItems.push({
        ...product,
        quantity: 1
      });

    }

    sessionStorage.setItem(
      'cart',
      JSON.stringify(this.cartItems)
    );

    console.log(this.cartItems);
  }


  getCartItems() {

    return this.cartItems;

  }
}