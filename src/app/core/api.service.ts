import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Product, Supplier, SupplierCreate, Buyer, BuyerCreate,
  Transaction, SupplierTransactionCreate, BuyerTransactionCreate,
  Payment, PaymentCreate, Dashboard
} from './models';

const API = 'http://localhost:5000/api';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  // ---- Products ----
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${API}/products`);
  }

  // ---- Suppliers ----
  getSuppliers(): Observable<Supplier[]> {
    return this.http.get<Supplier[]>(`${API}/suppliers`);
  }
  getSupplier(id: number): Observable<Supplier> {
    return this.http.get<Supplier>(`${API}/suppliers/${id}`);
  }
  createSupplier(data: SupplierCreate): Observable<Supplier> {
    return this.http.post<Supplier>(`${API}/suppliers`, data);
  }
  updateSupplier(id: number, data: any): Observable<Supplier> {
    return this.http.put<Supplier>(`${API}/suppliers/${id}`, data);
  }
  deleteSupplier(id: number): Observable<void> {
    return this.http.delete<void>(`${API}/suppliers/${id}`);
  }

  // ---- Buyers ----
  getBuyers(): Observable<Buyer[]> {
    return this.http.get<Buyer[]>(`${API}/buyers`);
  }
  getBuyer(id: number): Observable<Buyer> {
    return this.http.get<Buyer>(`${API}/buyers/${id}`);
  }
  createBuyer(data: BuyerCreate): Observable<Buyer> {
    return this.http.post<Buyer>(`${API}/buyers`, data);
  }
  updateBuyer(id: number, data: any): Observable<Buyer> {
    return this.http.put<Buyer>(`${API}/buyers/${id}`, data);
  }
  deleteBuyer(id: number): Observable<void> {
    return this.http.delete<void>(`${API}/buyers/${id}`);
  }

  // ---- Transactions ----
  getSupplierTransactions(supplierId?: number): Observable<Transaction[]> {
    const url = supplierId
      ? `${API}/transactions/supplier?supplierId=${supplierId}`
      : `${API}/transactions/supplier`;
    return this.http.get<Transaction[]>(url);
  }
  createSupplierTransaction(data: SupplierTransactionCreate): Observable<Transaction> {
    return this.http.post<Transaction>(`${API}/transactions/supplier`, data);
  }
  getBuyerTransactions(buyerId?: number): Observable<Transaction[]> {
    const url = buyerId
      ? `${API}/transactions/buyer?buyerId=${buyerId}`
      : `${API}/transactions/buyer`;
    return this.http.get<Transaction[]>(url);
  }
  createBuyerTransaction(data: BuyerTransactionCreate): Observable<Transaction> {
    return this.http.post<Transaction>(`${API}/transactions/buyer`, data);
  }

  // ---- Payments ----
  getPayments(partyType: string, partyId: number): Observable<Payment[]> {
    return this.http.get<Payment[]>(`${API}/payments?partyType=${partyType}&partyId=${partyId}`);
  }
  createPayment(data: PaymentCreate): Observable<Payment> {
    return this.http.post<Payment>(`${API}/payments`, data);
  }
  clearBalance(partyType: string, partyId: number): Observable<any> {
    return this.http.post(`${API}/payments/clear?partyType=${partyType}&partyId=${partyId}`, {});
  }

  // ---- Dashboard ----
  getDashboard(): Observable<Dashboard> {
    return this.http.get<Dashboard>(`${API}/dashboard`);
  }
}
