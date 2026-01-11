import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { switchMap } from 'rxjs/operators';
import { HikingApiService } from '../services/hiking-api.service';
import { Product } from '../models/product.model';
import { CartService } from '../services/cart.service';

@Component({
  standalone: true,
  selector: 'app-product-detail-page',
  templateUrl: './product-detail-page.component.html',
  styleUrls: ['./product-detail-page.component.scss'],
  imports: [CommonModule, RouterModule]
})
export class ProductDetailPageComponent implements OnInit {
  product?: Product;

  constructor(private route: ActivatedRoute, private api: HikingApiService, private cart: CartService) {}

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        switchMap((params) => this.api.getProductById(Number(params.get('id'))))
      )
      .subscribe((product) => (this.product = product));
  }

  addToCart(): void {
    if (this.product) {
      this.cart.addToCart(this.product, 1);
    }
  }
}
