import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../core/api.service';
import { Buyer } from '../../../core/models';

@Component({
  selector: 'app-buyer-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './buyer-list.component.html',
  styleUrl: './buyer-list.component.scss',
})
export class BuyerListComponent implements OnInit {
  buyers: Buyer[] = [];
  message = '';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadBuyers();
  }

  loadBuyers() {
    this.api.getBuyers().subscribe({
      next: data => this.buyers = data,
      error: () => console.log('API not available')
    });
  }

  deleteBuyer(id: number) {
    if (confirm('Are you sure you want to delete this buyer?')) {
      this.api.deleteBuyer(id).subscribe({
        next: () => {
          this.message = 'Buyer deleted successfully';
          this.loadBuyers();
          setTimeout(() => this.message = '', 3000);
        }
      });
    }
  }
}
