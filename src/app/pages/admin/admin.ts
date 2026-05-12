import { finalize } from 'rxjs';

import Swal from 'sweetalert2';

import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  OnInit,
  ViewChild
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';

import { Admin } from '../../services/admin';

import { AdminSidebar } from "../../shared/admin-sidebar/admin-sidebar";

@Component({

  selector: 'app-admin',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    AdminSidebar
  ],

  templateUrl: './admin.html',

  styleUrl: './admin.css'

})

export class AdminComponent implements OnInit {

  imagePreview: any = '';

  products: any[] = [];

  categories: any[] = [];

  isEdit = false;

  isLoading = false;

  totalProducts = 0;

  totalCategories = 0;

  currentPage = 1;

  itemsPerPage = 6;

  totalValue = 0;

  discountProducts = 0;

  editId = 0;

  searchText = '';

  categoryName = '';

  @ViewChild('fileInput')
  fileInput!: ElementRef;

  product: any = {

    name: '',
    description: '',
    price: null,
    discountPercent: 0,
    categoryId: ''

  };

  selectedFile: any;

  constructor(

    private adminService: Admin,

    private cd: ChangeDetectorRef,

    private router: Router

  ) {}

  ngOnInit(): void {

    this.loadProducts();

    this.loadCategories();

  }

  /* ===========================
      TRACK BY
  =========================== */

  trackByProduct(index: number, item: any)
  {
      return item.id;
  }

  /* ===========================
      LOAD PRODUCTS
  =========================== */

  loadProducts()
  {
      this.isLoading = true;

      this.adminService

      .getProducts()

      .pipe(

        finalize(() =>
        {
            this.isLoading = false;

            this.cd.detectChanges();
        })

      )

      .subscribe({

        next: (res: any) =>
        {
            this.products = [...res];

            this.totalProducts =
            this.products.length;

            this.totalValue =
            this.products.reduce(

              (sum: number, item: any) =>

              sum + item.price,

              0
            );

            this.discountProducts =
            this.products.filter(

              (x: any) =>

              x.discountPercent > 0

            ).length;

            this.cd.detectChanges();
        },

        error: (err) =>
        {
            console.log(err);
        }

      });
  }

  /* ===========================
      PAGINATION
  =========================== */

  get paginatedProducts()
  {
      const filtered =

      this.products.filter(

        x =>

        x.name.toLowerCase()

        .includes(

          this.searchText.toLowerCase()

        )

      );

      const start =

      (this.currentPage - 1)

      *

      this.itemsPerPage;

      const end =
      start +
      this.itemsPerPage;

      return filtered.slice(
        start,
        end
      );
  }

  nextPage()
  {
      this.currentPage++;
  }

  prevPage()
  {
      if(this.currentPage > 1)
      {
          this.currentPage--;
      }
  }

  /* ===========================
      LOAD CATEGORIES
  =========================== */

  loadCategories()
  {
      this.adminService

      .getCategories()

      .subscribe({

        next: (res: any) =>
        {
            this.categories = [...res];

            this.totalCategories =
            this.categories.length;

            this.cd.detectChanges();
        },

        error: (err) =>
        {
            console.log(err);
        }

      });
  }

  /* ===========================
      IMAGE SELECT
  =========================== */

  onFileSelect(event: any)
  {
      this.selectedFile =
      event.target.files[0];

      if(this.selectedFile)
      {
          const reader =
          new FileReader();

          reader.onload = (e: any) =>
          {
              this.imagePreview =
              e.target.result;

              this.cd.detectChanges();
          };

          reader.readAsDataURL(
            this.selectedFile
          );
      }
  }

  /* ===========================
      RESET FORM
  =========================== */

  resetForm()
  {
      this.product = {

        name: '',
        description: '',
        price: null,
        discountPercent: 0,
        categoryId: ''

      };

      this.selectedFile = null;

      this.imagePreview = '';

      this.isEdit = false;

      this.editId = 0;

      if(this.fileInput)
      {
          this.fileInput.nativeElement.value = '';
      }

      this.cd.detectChanges();
  }

  /* ===========================
      ADD CATEGORY
  =========================== */

  addCategory()
  {
      if(this.categoryName.trim() === '')
      {
          Swal.fire({

            icon: 'warning',

            title: 'Required',

            text: 'Enter Category Name'

          });

          return;
      }

      const data = {

        name: this.categoryName

      };

      this.adminService

      .addCategory(data)

      .subscribe({

        next: () =>
        {
            Swal.fire({

              icon: 'success',

              title: 'Success',

              text: 'Category Added'

            });

            this.categoryName = '';

            this.loadCategories();
        }

      });
  }

  /* ===========================
      DELETE CATEGORY
  =========================== */

  deleteCategory(id: number)
  {
      this.adminService

      .deleteCategory(id)

      .subscribe({

        next: () =>
        {
            this.categories =

            this.categories.filter(
              x => x.id !== id
            );

            this.totalCategories =
            this.categories.length;

            this.cd.detectChanges();

            Swal.fire({

              icon: 'success',

              title: 'Deleted',

              text: 'Category Deleted'

            });
        }

      });
  }

  /* ===========================
      EDIT PRODUCT
  =========================== */

  editProduct(item: any)
  {
      this.isEdit = true;

      this.editId = item.id;

      this.imagePreview =
      item.imageUrl;

      this.product = {

        name: item.name,

        description: item.description,

        price: item.price,

        discountPercent: item.discountPercent,

        categoryId: item.categoryId

      };

      this.cd.detectChanges();
  }

  /* ===========================
      ADD PRODUCT
  =========================== */

  addProduct()
  {
      if(

        this.product.name.trim() === '' ||

        this.product.description.trim() === '' ||

        !this.product.price ||

        this.product.categoryId === '' ||

        (!this.selectedFile && !this.isEdit)

      )
      {
          Swal.fire({

            icon: 'warning',

            title: 'Required',

            text: 'Please Fill All Fields'

          });

          return;
      }

      const formData =
      new FormData();

      formData.append(
        'name',
        this.product.name
      );

      formData.append(
        'description',
        this.product.description
      );

      formData.append(
        'price',
        this.product.price
      );

      formData.append(
        'discountPercent',
        this.product.discountPercent
      );

      formData.append(
        'categoryId',
        this.product.categoryId
      );

      if(this.selectedFile)
      {
          formData.append(
            'image',
            this.selectedFile
          );
      }

      /* UPDATE */

      if(this.isEdit)
      {
          this.adminService

          .updateProduct(
            this.editId,
            formData
          )

          .subscribe({

            next: () =>
            {
                this.loadProducts();

                this.resetForm();

                Swal.fire({

                  icon: 'success',

                  title: 'Updated',

                  text:
                  'Product Updated Successfully'

                });
            }

          });
      }

      /* ADD */

      else
      {
          this.adminService

          .uploadProduct(formData)

          .subscribe({

            next: (res: any) =>
            {
                this.products.unshift(res);

                this.totalProducts =
                this.products.length;

                this.totalValue =
                this.products.reduce(

                  (sum: number, item: any) =>

                  sum + item.price,

                  0
                );

                this.discountProducts =
                this.products.filter(

                  (x: any) =>

                  x.discountPercent > 0

                ).length;

                this.resetForm();

                this.cd.detectChanges();

                Swal.fire({

                  icon: 'success',

                  title: 'Success',

                  text:
                  'Product Added Successfully'

                });
            }

          });
      }
  }

  /* ===========================
      DELETE PRODUCT
  =========================== */

  deleteProduct(id: number)
  {
      this.adminService

      .deleteProduct(id)

      .subscribe({

        next: () =>
        {
            this.products =

            this.products.filter(
              x => x.id !== id
            );

            this.totalProducts =
            this.products.length;

            this.totalValue =
            this.products.reduce(

              (sum: number, item: any) =>

              sum + item.price,

              0
            );

            this.discountProducts =
            this.products.filter(

              (x: any) =>

              x.discountPercent > 0

            ).length;

            this.cd.detectChanges();

            Swal.fire({

              icon: 'success',

              title: 'Deleted',

              text:
              'Product Deleted Successfully'

            });
        }

      });
  }

  /* ===========================
      LOGOUT
  =========================== */

  logout()
  {
      localStorage.removeItem(
        'token'
      );

      this.router.navigate([
        '/login'
      ]);
  }

}