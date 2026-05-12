import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Product } from '../../services/product';
import { Cart } from '../../services/cart';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu implements OnInit {

  products: any[] = [];
currentPage = 1;

itemsPerPage = 6;
  constructor(
    private productService: Product,
    private cartService: Cart,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.loadProducts();
  }

  loadProducts()
  {
    this.productService.getProducts()
      .subscribe({

        next: (res: any) => {

          this.products = res;

          console.log(this.products);

          this.cdr.detectChanges();
        },

        error: (err) => {

          console.log(err);

        }

      });
  }
get paginatedProducts()
{
    const start =

    (this.currentPage - 1)
    *
    this.itemsPerPage;

    const end =
    start +
    this.itemsPerPage;

    return this.products.slice(
      start,
      end
    );
}
getItemQuantity(productId: number)
{
    const cartItems =
    this.cartService.getCartItems();

    const item =
    cartItems.find(

      (x: any) =>
      x.id === productId

    );

    return item
    ? item.quantity
    : 0;
}

increaseQuantity(item: any)
{
    this.cartService.addToCart(item);
}

decreaseQuantity(item: any)
{
    let cart =
    this.cartService.getCartItems();

    const existing =
    cart.find(

      (x: any) =>
      x.id === item.id

    );

    if(existing)
    {
        existing.quantity--;

        if(existing.quantity <= 0)
        {
            cart =
            cart.filter(

              (x: any) =>
              x.id !== item.id

            );
        }

        sessionStorage.setItem(

          'cart',

          JSON.stringify(cart)

        );
    }
}
nextPage()
{
    if(
      this.currentPage
      <
      Math.ceil(
        this.products.length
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
  addToCart(item: any)
  {
    this.cartService.addToCart(item);

    alert('Product Added To Cart');
  }
}