import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../core/api.service';
import { Buyer, Product, Transaction } from '../../../core/models';

@Component({
  selector: 'app-sales-entry',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './sales-entry.component.html',
  styleUrl: './sales-entry.component.scss',
})
export class SalesEntryComponent implements OnInit {
  form!: FormGroup;
  buyers: Buyer[] = [];
  products: Product[] = [];
  transactions: Transaction[] = [];
  selectedBuyer: Buyer | null = null;
  previewKg = 0;
  previewTotal = 0;
  successMsg = '';

  constructor(private fb: FormBuilder, private api: ApiService) {}

  ngOnInit() {
    this.form = this.fb.group({
      buyerId: [0, [Validators.required, Validators.min(1)]],
      productId: [0, [Validators.required, Validators.min(1)]],
      weightMaun: [0, [Validators.required, Validators.min(0.01)]],
      transactionDate: [new Date().toISOString().split('T')[0]],
      notes: ['']
    });

    this.api.getBuyers().subscribe(b => this.buyers = b);
    this.api.getProducts().subscribe(p => this.products = p);
    this.loadTransactions();
  }

  onBuyerChange() {
    const id = this.form.value.buyerId;
    this.selectedBuyer = this.buyers.find(b => b.id === id) || null;
    if (this.selectedBuyer) {
      this.form.patchValue({ productId: this.selectedBuyer.defaultProductId });
    }
    this.calculatePreview();
  }

  calculatePreview() {
    const maun = this.form.value.weightMaun || 0;
    this.previewKg = maun * 40;
    this.previewTotal = maun * (this.selectedBuyer?.pricePerMaun || 0);
  }

  loadTransactions() {
    this.api.getBuyerTransactions().subscribe(t => this.transactions = t);
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.api.createBuyerTransaction(this.form.value).subscribe({
      next: () => {
        this.successMsg = `Sale recorded: ${this.form.value.weightMaun} Maun = Rs ${this.previewTotal}`;
        this.form.patchValue({ weightMaun: 0, notes: '' });
        this.previewKg = 0;
        this.previewTotal = 0;
        this.loadTransactions();
        this.api.getBuyers().subscribe(b => {
          this.buyers = b;
          this.onBuyerChange();
        });
        setTimeout(() => this.successMsg = '', 5000);
      }
    });
  }
}
