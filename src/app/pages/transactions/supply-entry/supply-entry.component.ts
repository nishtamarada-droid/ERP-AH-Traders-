import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../core/api.service';
import { Supplier, Product, Transaction } from '../../../core/models';

@Component({
  selector: 'app-supply-entry',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './supply-entry.component.html',
  styleUrl: './supply-entry.component.scss',
})
export class SupplyEntryComponent implements OnInit {
  form!: FormGroup;
  suppliers: Supplier[] = [];
  products: Product[] = [];
  transactions: Transaction[] = [];
  selectedSupplier: Supplier | null = null;
  previewKg = 0;
  previewTotal = 0;
  successMsg = '';

  constructor(private fb: FormBuilder, private api: ApiService) {}

  ngOnInit() {
    this.form = this.fb.group({
      supplierId: [0, [Validators.required, Validators.min(1)]],
      productId: [0, [Validators.required, Validators.min(1)]],
      weightMaun: [0, [Validators.required, Validators.min(0.01)]],
      transactionDate: [new Date().toISOString().split('T')[0]],
      notes: ['']
    });

    this.api.getSuppliers().subscribe(s => this.suppliers = s);
    this.api.getProducts().subscribe(p => this.products = p);
    this.loadTransactions();
  }

  onSupplierChange() {
    const id = this.form.value.supplierId;
    this.selectedSupplier = this.suppliers.find(s => s.id === id) || null;
    if (this.selectedSupplier) {
      this.form.patchValue({ productId: this.selectedSupplier.defaultProductId });
    }
    this.calculatePreview();
  }

  calculatePreview() {
    const maun = this.form.value.weightMaun || 0;
    this.previewKg = maun * 40;
    this.previewTotal = maun * (this.selectedSupplier?.pricePerMaun || 0);
  }

  loadTransactions() {
    this.api.getSupplierTransactions().subscribe(t => this.transactions = t);
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.api.createSupplierTransaction(this.form.value).subscribe({
      next: () => {
        this.successMsg = `Supply recorded: ${this.form.value.weightMaun} Maun = Rs ${this.previewTotal}`;
        this.form.patchValue({ weightMaun: 0, notes: '' });
        this.previewKg = 0;
        this.previewTotal = 0;
        this.loadTransactions();
        this.api.getSuppliers().subscribe(s => {
          this.suppliers = s;
          this.onSupplierChange();
        });
        setTimeout(() => this.successMsg = '', 5000);
      }
    });
  }
}
