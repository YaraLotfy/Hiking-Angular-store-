import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Observable } from 'rxjs';
import { HikingApiService } from '../services/hiking-api.service';
import { Product } from '../models/product.model';

@Component({
  standalone: true,
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss'],
  imports: [CommonModule, RouterModule]
})
export class HomePageComponent {
  featured$: Observable<Product[]> = this.api.getFeaturedProducts();
  newArrivals$: Observable<Product[]> = this.api.getNewArrivals();
  topRated$: Observable<Product[]> = this.api.getTopRated();

  constructor(private api: HikingApiService) {}
}
