import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../core/api.service';
import { Supplier, Buyer, Payment } from '../../../core/models';

@Component({
  selector: 'app-payment-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './payment-list.component.html',
  styleUrl: './payment-list.component.scss',
})
export class PaymentListComponent implements OnInit {
  form!: FormGroup;
  suppliers: Supplier[] = [];
  buyers: Buyer[] = [];
  partyList: { id: number; name: string }[] = [];
  payments: Payment[] = [];
  selectedPartyBalance: number | null = null;
  successMsg = '';

  constructor(private fb: FormBuilder, private api: ApiService) {}

  ngOnInit() {
    this.form = this.fb.group({
      partyType: ['', Validators.required],
      partyId: [0, [Validators.required, Validators.min(1)]],
      amount: [0, [Validators.required, Validators.min(1)]],
      paymentDate: [new Date().toISOString().split('T')[0]],
      notes: ['']
    });

    this.loadData();
  }

  loadData() {
    this.api.getSuppliers().subscribe(s => this.suppliers = s);
    this.api.getBuyers().subscribe(b => this.buyers = b);
  }

  onPartyTypeChange() {
    this.form.patchValue({ partyId: 0 });
    this.selectedPartyBalance = null;
    this.payments = [];

    if (this.form.value.partyType === 'Supplier') {
      this.partyList = this.suppliers.map(s => ({ id: s.id, name: s.name }));
    } else if (this.form.value.partyType === 'Buyer') {
      this.partyList = this.buyers.map(b => ({ id: b.id, name: b.name }));
    } else {
      this.partyList = [];
    }
  }

  onPartyChange() {
    const partyType = this.form.value.partyType;
    const partyId = this.form.value.partyId;

    if (partyType === 'Supplier') {
      const s = this.suppliers.find(x => x.id === partyId);
      this.selectedPartyBalance = s?.pendingBalance ?? null;
    } else {
      const b = this.buyers.find(x => x.id === partyId);
      this.selectedPartyBalance = b?.pendingBalance ?? null;
    }

    if (partyId > 0) {
      this.api.getPayments(partyType, partyId).subscribe(p => this.payments = p);
    }
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.api.createPayment(this.form.value).subscribe({
      next: () => {
        this.successMsg = 'Payment recorded successfully!';
        this.form.patchValue({ amount: 0, notes: '' });
        this.loadData();
        setTimeout(() => {
          this.onPartyChange();
        }, 500);
        setTimeout(() => this.successMsg = '', 4000);
      }
    });
  }

  clearBalance() {
    const { partyType, partyId } = this.form.value;
    if (confirm(`Are you sure you want to clear the full balance for this ${partyType}?`)) {
      this.api.clearBalance(partyType, partyId).subscribe({
        next: () => {
          this.successMsg = 'Balance cleared successfully!';
          this.loadData();
          setTimeout(() => {
            this.onPartyChange();
          }, 500);
          setTimeout(() => this.successMsg = '', 4000);
        }
      });
    }
  }
}
