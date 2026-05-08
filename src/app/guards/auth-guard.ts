import { inject } from '@angular/core';

import {
  CanActivateFn,
  Router
} from '@angular/router';

import Swal from 'sweetalert2';

export const authGuard:
CanActivateFn = () =>
{
    const token =
    localStorage.getItem('token');

    const router =
    inject(Router);

    if(token)
    {
        return true;
    }

    Swal.fire({

      icon: 'error',
      title: 'Please Login First'

    });

    router.navigate(['/login']);

    return false;
};