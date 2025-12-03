import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HikingApiService } from '../services/hiking-api.service';
import { Product } from '../models/product.model';
import { CartService } from '../services/cart.service';

@Component({
  standalone: true,
  selector: 'app-products-page',
  templateUrl: './products-page.component.html',
  styleUrls: ['./products-page.component.scss'],
  imports: [CommonModule, RouterModule, FormsModule]
})
export class ProductsPageComponent implements OnInit {
  products: Product[] = [];
  filtered: Product[] = [];
  categories: Array<Product['category'] | 'all'> = ['all', 'packs', 'apparel', 'camping', 'navigation'];
  selectedCategory: Product['category'] | 'all' = 'all';
  searchTerm = '';

  constructor(private api: HikingApiService, private cart: CartService) {}

  ngOnInit(): void {
    this.api.getProducts().subscribe((products) => {
      this.products = products;
      this.filtered = products;
    });
  }

  addToCart(product: Product): void {
    this.cart.addToCart(product, 1);
  }

  filter(): void {
    this.filtered = this.products.filter((product) => {
      const categoryMatch = this.selectedCategory === 'all' || product.category === this.selectedCategory;
      const term = this.searchTerm.trim().toLowerCase();
      const searchMatch = !term || product.name.toLowerCase().includes(term) || product.description.toLowerCase().includes(term);
      return categoryMatch && searchMatch;
    });
  }
}
