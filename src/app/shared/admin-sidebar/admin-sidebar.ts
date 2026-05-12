import { Component } from '@angular/core';

import { RouterLink, Router }
from '@angular/router';

@Component({

  selector: 'app-admin-sidebar',

  standalone: true,

  imports: [RouterLink],

  templateUrl:
  './admin-sidebar.html',

  styleUrl:
  './admin-sidebar.css'

})

export class AdminSidebar
{
    constructor(
      private router: Router
    ) {}

    logout()
    {
        localStorage.removeItem(
          'token'
        );

        this.router.navigate(
          ['/login']
        );

        window.location.reload();
    }
}