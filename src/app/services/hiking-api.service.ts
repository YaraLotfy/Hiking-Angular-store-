import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Product } from '../models/product.model';
import { AuthResponse, User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class HikingApiService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Summit 45L Technical Pack',
      category: 'packs',
      price: 189,
      rating: 4.7,
      description: 'Lightweight alpine pack with modular hip-belt, ice-tool retention, and breathable back panel.',
      highlights: ['45L capacity', 'AeroVent suspension', 'Hydration compatible'],
      image: 'assets/packs/summit-pack.jpg',
      stock: 12
    },
    {
      id: 2,
      name: 'Cascade Pro Rain Shell',
      category: 'apparel',
      price: 159,
      rating: 4.8,
      description: '3-layer waterproof-breathable jacket with pit zips, articulated sleeves, and helmet-compatible hood.',
      highlights: ['20k/20k membrane', 'Recycled face fabric', 'Fully seam taped'],
      image: 'assets/apparel/rain-shell.jpg',
      stock: 18
    },
    {
      id: 3,
      name: 'AlpineLite Trekking Poles',
      category: 'camping',
      price: 129,
      rating: 4.5,
      description: 'Collapsible carbon poles with extended foam grips and tungsten carbide tips for mixed terrain.',
      highlights: ['Carbon shaft', 'Quick-lock', 'Extended choke-up grip'],
      image: 'assets/camping/trekking-poles.jpg',
      stock: 22
    },
    {
      id: 4,
      name: 'Trailhead GPS Beacon',
      category: 'navigation',
      price: 249,
      rating: 4.9,
      description: 'Satellite messenger with offline topo maps, SOS button, and multi-day battery life.',
      highlights: ['Global SOS', 'Offline mapping', 'USB-C fast charge'],
      image: 'assets/navigation/gps.jpg',
      stock: 7
    },
    {
      id: 5,
      name: 'Merino Trail Crew Socks (2-pack)',
      category: 'apparel',
      price: 32,
      rating: 4.6,
      description: 'Temperature-regulating merino blend with targeted cushioning and seamless toe.',
      highlights: ['Anti-blister weave', 'Odor resistant', 'Reinforced heel & toe'],
      image: 'assets/apparel/merino-socks.jpg',
      stock: 40
    },
    {
      id: 6,
      name: 'RidgeLine 2P Ultralight Tent',
      category: 'camping',
      price: 329,
      rating: 4.8,
      description: 'Freestanding two-person tent with DAC featherlite poles and lightning-quick setup.',
      highlights: ['Trail weight 2lb 14oz', 'Dual vestibules', 'Color-coded pitch'],
      image: 'assets/camping/ultralight-tent.jpg',
      stock: 9
    }
  ];

  private users: User[] = [
    { id: 1, email: 'demo@hiking.store', name: 'Demo Hiker', password: 'Adventure1!' }
  ];

  getProducts(): Observable<Product[]> {
    return of(this.products).pipe(delay(150));
  }

  getFeaturedProducts(): Observable<Product[]> {
    return of(this.products.slice(0, 3)).pipe(delay(120));
  }

  getNewArrivals(): Observable<Product[]> {
    return of(this.products.slice(3)).pipe(delay(120));
  }

  getTopRated(): Observable<Product[]> {
    return of([...this.products].sort((a, b) => b.rating - a.rating).slice(0, 4)).pipe(delay(120));
  }

  getProductById(id: number): Observable<Product> {
    const product = this.products.find((item) => item.id === id);
    if (!product) {
      return throwError(() => new Error('Product not found'));
    }
    return of(product).pipe(delay(100));
  }

  searchProducts(term: string): Observable<Product[]> {
    const normalized = term.trim().toLowerCase();
    if (!normalized) {
      return this.getProducts();
    }
    const results = this.products.filter(
      (product) => product.name.toLowerCase().includes(normalized) || product.description.toLowerCase().includes(normalized)
    );
    return of(results).pipe(delay(80));
  }

  register(payload: Pick<User, 'email' | 'name' | 'password'>): Observable<AuthResponse> {
    const existing = this.users.find((u) => u.email === payload.email.toLowerCase());
    if (existing) {
      return throwError(() => new Error('Email already registered'));
    }
    const newUser: User = {
      id: this.users.length + 1,
      email: payload.email.toLowerCase(),
      name: payload.name,
      password: payload.password
    };
    this.users.push(newUser);
    return of({ token: this.buildToken(newUser), user: this.stripSensitive(newUser) }).pipe(delay(150));
  }

  login(email: string, password: string): Observable<AuthResponse> {
    const user = this.users.find((u) => u.email === email.toLowerCase() && u.password === password);
    if (!user) {
      return throwError(() => new Error('Invalid credentials'));
    }
    return of({ token: this.buildToken(user), user: this.stripSensitive(user) }).pipe(delay(150));
  }

  private buildToken(user: User): string {
    return btoa(`${user.id}:${user.email}`);
  }

  private stripSensitive(user: User): Omit<User, 'password'> {
    const { password, ...safeUser } = user;
    return safeUser;
  }
}
