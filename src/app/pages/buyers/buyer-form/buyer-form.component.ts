import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../../core/api.service';
import { Product } from '../../../core/models';

@Component({
  selector: 'app-buyer-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './buyer-form.component.html',
  styleUrl: './buyer-form.component.scss',
})
export class BuyerFormComponent implements OnInit {
  form!: FormGroup;
  products: Product[] = [];
  isEdit = false;
  editId = 0;

  constructor(
    private fb: FormBuilder,
    private api: ApiService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      name: ['', Validators.required],
      phone: [''],
      defaultProductId: [0, [Validators.required, Validators.min(1)]],
      pricePerMaun: [0, [Validators.required, Validators.min(1)]]
    });

    this.api.getProducts().subscribe(p => this.products = p);

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.editId = +id;
      this.api.getBuyer(this.editId).subscribe(b => {
        this.form.patchValue({
          name: b.name,
          phone: b.phone,
          defaultProductId: b.defaultProductId,
          pricePerMaun: b.pricePerMaun
        });
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) return;
    const data = this.form.value;

    if (this.isEdit) {
      this.api.updateBuyer(this.editId, data).subscribe(() => {
        this.router.navigate(['/buyers']);
      });
    } else {
      this.api.createBuyer(data).subscribe(() => {
        this.router.navigate(['/buyers']);
      });
    }
  }
}
