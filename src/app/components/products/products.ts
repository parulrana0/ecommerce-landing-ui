import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products = [
    { name: 'Mobile', price: 15000 },
    { name: 'Shoes', price: 2000 },
    { name: 'Laptop', price: 50000 }
  ];

}
