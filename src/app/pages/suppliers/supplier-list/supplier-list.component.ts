import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../core/api.service';
import { Supplier } from '../../../core/models';

@Component({
  selector: 'app-supplier-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './supplier-list.component.html',
  styleUrl: './supplier-list.component.scss',
})
export class SupplierListComponent implements OnInit {
  suppliers: Supplier[] = [];
  message = '';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadSuppliers();
  }

  loadSuppliers() {
    this.api.getSuppliers().subscribe({
      next: data => this.suppliers = data,
      error: () => console.log('API not available')
    });
  }

  deleteSupplier(id: number) {
    if (confirm('Are you sure you want to delete this supplier?')) {
      this.api.deleteSupplier(id).subscribe({
        next: () => {
          this.message = 'Supplier deleted successfully';
          this.loadSuppliers();
          setTimeout(() => this.message = '', 3000);
        }
      });
    }
  }
}
