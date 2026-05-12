import { CommonModule }
from '@angular/common';

import {

  Component,

  DoCheck

} from '@angular/core';

import {

  Router,

  RouterLink

} from '@angular/router';

@Component({

  selector: 'app-navbar',

  standalone: true,

  imports: [

    CommonModule,

    RouterLink

  ],

  templateUrl: './navbar.html',

  styleUrls: ['./navbar.css']

})

export class Navbar implements DoCheck
{
  hideNavbar = false;

  constructor(
    public router: Router
  ) {}

  ngDoCheck()
  {
      this.checkNavbar();
  }

  checkNavbar()
  {
      const currentUrl =
      this.router.url;

      /* HIDE NAVBAR ON ADMIN PAGES */

      if(
        currentUrl.includes('/admin')
        ||
        currentUrl.includes('/orders')
        ||
        currentUrl.includes('/dashboard')
      )
      {
          this.hideNavbar = true;
      }
      else
      {
          this.hideNavbar = false;
      }
  }
}