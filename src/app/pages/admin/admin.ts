import Swal from 'sweetalert2';
import { ChangeDetectorRef } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ViewChild, ElementRef } from '@angular/core';
import { Admin } from '../../services/admin';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class AdminComponent implements OnInit {
imagePreview: any =
'https://via.placeholder.com/300x250';
  products: any[] = [];
  categories: any[] = [];
  isEdit = false;
totalProducts = 0;

totalCategories = 0;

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
    price: 0,
    discountPercent: 0,
    categoryId: ''

  };

  selectedFile: any;

  constructor(
    private adminService: Admin,
    private cd: ChangeDetectorRef,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.loadProducts();
    this.loadCategories();
  }
  editProduct(item: any) {
    this.isEdit = true;

    this.editId = item.id;
this.imagePreview = item.imageUrl;
    this.product = {

      name: item.name,
      description: item.description,
      price: item.price,
      discountPercent: item.discountPercent,
      categoryId: item.categoryId

    };
  }
  loadProducts()
{
    this.adminService
      .getProducts()
      .subscribe((res: any) => {

        this.products = res;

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

      });
}
  loadCategories() {
    this.adminService
      .getCategories()
      .subscribe((res: any) => {

       this.categories = res;

this.totalCategories =
this.categories.length;

this.cd.detectChanges();

      });
  }
  onFileSelect(event: any)
{
    this.selectedFile =
      event.target.files[0];

    if(event.target.files[0])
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
          event.target.files[0]
        );
    }
}
addCategory()
{
    const data = {

      name: this.categoryName

    };

    this.adminService
      .addCategory(data)
      .subscribe(() => {

        Swal.fire({

          icon: 'success',
          title: 'Success',
          text: 'Category Added'

        });

        this.categoryName = '';

        this.loadCategories();

      });
}

deleteCategory(id: number)
{
    this.adminService
      .deleteCategory(id)
      .subscribe(() => {

        Swal.fire({

          icon: 'success',
          title: 'Deleted',
          text: 'Category Deleted'

        });

        this.categories =
          this.categories.filter(
            x => x.id !== id
          );

      });
}
  addProduct() {

    const formData = new FormData();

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
      this.product.price.toString()
    );

    formData.append(
      'discountPercent',
      this.product.discountPercent.toString()
    );

    formData.append(
      'categoryId',
      this.product.categoryId.toString()
    );

    if (this.selectedFile) {
      formData.append(
        'image',
        this.selectedFile
      );
    }
    if (this.isEdit) {
      this.adminService
        .updateProduct(
          this.editId,
          formData
        )
        .subscribe({

          next: () => {

            Swal.fire({

              icon: 'success',
             title: 'Updated',
text: 'Product Updated Successfully'
            });

            this.loadProducts();

            this.isEdit = false;
this.editId = 0;
            this.product = {

              name: '',
              description: '',
              price: 0,
              discountPercent: 0,
              categoryId: ''

            };

            this.selectedFile = null;
            this.fileInput.nativeElement.value = '';
this.imagePreview =
'https://via.placeholder.com/300x250';
            setTimeout(() => {

              this.cd.detectChanges();

            }, 100);

          },
          error: (err) => {

            console.log(err);

          }

        });
    }
   else
{
    this.adminService
      .uploadProduct(formData)
      .subscribe({

        next: () => {

          Swal.fire({

            icon: 'success',
            title: 'Success',
            text: 'Product Added Successfully'

          });

          this.loadProducts();

          this.isEdit = false;

          this.editId = 0;

          this.product = {

            name: '',
            description: '',
            price: 0,
            discountPercent: 0,
            categoryId: ''

          };

          this.selectedFile = null;
this.fileInput.nativeElement.value = '';
          this.imagePreview =
          'https://via.placeholder.com/300x250';

          setTimeout(() => {

            this.cd.detectChanges();

          }, 100);

        },

        error: (err) => {

          console.log(err);

        }

      });
}
  }
  logout()
{
    localStorage.removeItem(
      'token'
    );

    Swal.fire({

      icon: 'success',
      title: 'Logged Out'

    });

    this.router.navigate(['/login']);
}
deleteProduct(id: number)
{
    this.adminService
      .deleteProduct(id)
      .subscribe({

        next: () => {

          Swal.fire({

            icon: 'success',
            title: 'Deleted',
            text: 'Product Deleted Successfully'

          });

          this.adminService
            .getProducts()
            .subscribe((res: any) => {

              this.products = res;

              this.isEdit = false;

              this.product = {

                name: '',
                description: '',
                price: 0,
                discountPercent: 0,
                categoryId: ''

              };

              this.selectedFile = null;

              this.imagePreview =
              'https://via.placeholder.com/300x250';

              this.fileInput.nativeElement.value = '';

              this.cd.detectChanges();

            });

        },

        error: (err) => {

          console.log(err);

          Swal.fire({

            icon: 'error',
            title: 'Error',
            text: 'Delete Failed'

          });

        }

      });
}
}