import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../../core/api.service';
import { Product } from '../../../core/models';

@Component({
  selector: 'app-supplier-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './supplier-form.component.html',
  styleUrl: './supplier-form.component.scss',
})
export class SupplierFormComponent implements OnInit {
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
      vehicleType: ['', Validators.required],
      defaultProductId: [0, [Validators.required, Validators.min(1)]],
      pricePerMaun: [0, [Validators.required, Validators.min(1)]],
      advancePayment: [0]
    });

    this.api.getProducts().subscribe(p => this.products = p);

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.editId = +id;
      this.api.getSupplier(this.editId).subscribe(s => {
        this.form.patchValue({
          name: s.name,
          phone: s.phone,
          vehicleType: s.vehicleType,
          defaultProductId: s.defaultProductId,
          pricePerMaun: s.pricePerMaun
        });
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) return;
    const data = this.form.value;

    if (this.isEdit) {
      this.api.updateSupplier(this.editId, data).subscribe(() => {
        this.router.navigate(['/suppliers']);
      });
    } else {
      this.api.createSupplier(data).subscribe(() => {
        this.router.navigate(['/suppliers']);
      });
    }
  }
}
