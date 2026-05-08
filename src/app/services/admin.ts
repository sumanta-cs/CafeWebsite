import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Admin {

  apiUrl = 'http://localhost:5258/api/products';

  constructor(private http: HttpClient) {}

  getCategories()
{
  return this.http.get(
    'http://localhost:5258/api/categories'
  );
}
updateProduct(id: number, data: FormData)
{
  return this.http.put(
    `${this.apiUrl}/${id}`,
    data
  );
}
  uploadProduct(data: FormData)
  {
    return this.http.post(
      `${this.apiUrl}/upload`,
      data
    );
  }
  addCategory(data: any)
{
  return this.http.post(
    'http://localhost:5258/api/categories',
    data
  );
}

deleteCategory(id: number)
{
  return this.http.delete(
    `http://localhost:5258/api/categories/${id}`
  );
}

  getProducts()
  {
    return this.http.get(this.apiUrl);
  }

  deleteProduct(id: number)
  {
    return this.http.delete(
      `${this.apiUrl}/${id}`
    );
  }
}