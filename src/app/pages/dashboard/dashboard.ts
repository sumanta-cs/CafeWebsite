import { CommonModule }
from '@angular/common';

import { HttpClient }
from '@angular/common/http';

import { Component, OnInit }
from '@angular/core';
import { ChangeDetectorRef }
from '@angular/core';
import { AdminSidebar } from "../../shared/admin-sidebar/admin-sidebar";

@Component({

  selector: 'app-dashboard',

  standalone: true,

  imports: [CommonModule, AdminSidebar],

  templateUrl: './dashboard.html',

  styleUrls: ['./dashboard.css']

})

export class Dashboard
implements OnInit {

  dashboardData: any;

  constructor(

  private http: HttpClient,

  private cd: ChangeDetectorRef

) {}

  ngOnInit(): void {

    this.loadDashboard();

  }

  loadDashboard()
  {
      this.http.get(

        'http://localhost:5258/api/orders/dashboard'

      ).subscribe({

        next: (res) => {

          console.log(res);

        this.dashboardData = res;

this.cd.detectChanges();

        },

        error: (err) => {

          console.log(err);

        }

      });
  }

}