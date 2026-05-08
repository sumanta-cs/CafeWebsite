import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Product } from '../../services/product';
import { Cart } from '../../services/cart';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu implements OnInit {

  products: any[] = [];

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

  addToCart(item: any)
  {
    this.cartService.addToCart(item);

    alert('Product Added To Cart');
  }
}