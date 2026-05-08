import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cart } from '../../services/cart';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent implements OnInit {

  cartItems: any[] = [];

  total = 0;

  constructor(private cartService: Cart) {}

  ngOnInit(): void {

    this.cartItems = this.cartService.getCartItems();

    this.calculateTotal();
  }


  increaseQuantity(item: any)
  {
      item.quantity++;

      this.saveCart();

      this.calculateTotal();
  }


  decreaseQuantity(item: any)
  {
      if(item.quantity > 1)
      {
          item.quantity--;

          this.saveCart();

          this.calculateTotal();
      }
  }


  removeItem(item: any)
  {
      this.cartItems =
        this.cartItems.filter(x => x.id !== item.id);

      this.saveCart();

      this.calculateTotal();
  }


  calculateTotal()
  {
      this.total = 0;

      for(let item of this.cartItems)
      {
          const discountPrice =
            item.price -
            (item.price * item.discountPercent / 100);

          this.total +=
            discountPrice * item.quantity;
      }
  }


  saveCart()
  {
      localStorage.setItem(
        'cart',
        JSON.stringify(this.cartItems)
      );
  }
}