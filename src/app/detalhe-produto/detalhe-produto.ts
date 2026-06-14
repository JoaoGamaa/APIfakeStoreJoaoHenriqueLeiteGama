import { CommonModule, CurrencyPipe, DecimalPipe } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Product } from '../models/fake-store.models';
import { FakeStoreApiService } from '../services/fake-store-api';

@Component({
  selector: 'app-detalhe-produto',
  imports: [CommonModule, CurrencyPipe, DecimalPipe, RouterLink],
  templateUrl: './detalhe-produto.html',
  styleUrl: './detalhe-produto.css',
})
export class DetalheProduto implements OnInit {
  product: Product | null = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private api: FakeStoreApiService,
    private cd: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));

      if (!id) {
        this.error = 'Produto invalido.';
        this.loading = false;
        return;
      }

      this.buscarProduto(id);
    });
  }

  buscarProduto(id: number): void {
    this.loading = true;
    this.error = '';

    this.api
      .getProduct(id)
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cd.detectChanges();
        }),
      )
      .subscribe({
        next: (product) => {
          this.product = product;
        },
        error: () => {
          this.error = 'Nao foi possivel carregar os detalhes deste produto.';
          this.cd.detectChanges();
        },
      });
  }
}
