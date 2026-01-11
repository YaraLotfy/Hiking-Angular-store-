import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  readonly items = signal<CartItem[]>([]);
  readonly total = computed(() =>
    this.items().reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  );

  addToCart(product: Product, quantity = 1): void {
    const existing = this.items().find((item) => item.product.id === product.id);
    if (existing) {
      existing.quantity += quantity;
      this.items.set([...this.items()]);
    } else {
      this.items.set([...this.items(), { product, quantity }]);
    }
  }

  updateQuantity(productId: number, quantity: number): void {
    this.items.set(
      this.items().map((item) =>
        item.product.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
      )
    );
  }

  remove(productId: number): void {
    this.items.set(this.items().filter((item) => item.product.id !== productId));
  }

  clear(): void {
    this.items.set([]);
  }
}
