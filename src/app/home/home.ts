import { CommonModule, CurrencyPipe, DecimalPipe } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Product } from '../models/fake-store.models';
import { FakeStoreApiService } from '../services/fake-store-api';

@Component({
  selector: 'app-home',
  imports: [CommonModule, CurrencyPipe, DecimalPipe, FormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  products: Product[] = [];
  categories: string[] = [];
  searchTerm = '';
  selectedCategory = 'Todas';
  loading = true;
  error = '';

  constructor(
    private api: FakeStoreApiService,
    private cd: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.api
      .getProducts()
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cd.detectChanges();
        }),
      )
      .subscribe({
        next: (products) => {
          this.products = products;
          this.categories = [...new Set(products.map((product) => product.category))];
        },
        error: () => {
          this.error = 'Nao foi possivel carregar os produtos da Fake Store API.';
          this.cd.detectChanges();
        },
      });
  }

  get filteredProducts(): Product[] {
    const term = this.searchTerm.trim().toLowerCase();

    return this.products.filter((product) => {
      const matchesCategory =
        this.selectedCategory === 'Todas' || product.category === this.selectedCategory;
      const matchesSearch =
        !term ||
        product.title.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }

  get featuredProduct(): Product | null {
    return this.products[0] ?? null;
  }

  get averagePrice(): number {
    if (!this.products.length) {
      return 0;
    }

    const total = this.products.reduce((sum, product) => sum + product.price, 0);
    return total / this.products.length;
  }

  trackByProductId(_index: number, product: Product): number {
    return product.id;
  }
}
