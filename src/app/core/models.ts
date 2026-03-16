// ============================================
// TypeScript interfaces matching our API DTOs
// ============================================

export interface Product {
  id: number;
  name: string;
}

export interface Supplier {
  id: number;
  name: string;
  phone?: string;
  vehicleType: string;
  productName: string;
  defaultProductId: number;
  pricePerMaun: number;
  advancePayment: number;
  pendingBalance: number;
  isActive: boolean;
  createdAt: string;
}

export interface SupplierCreate {
  name: string;
  phone?: string;
  vehicleType: string;
  defaultProductId: number;
  pricePerMaun: number;
  advancePayment: number;
}

export interface Buyer {
  id: number;
  name: string;
  phone?: string;
  productName: string;
  defaultProductId: number;
  pricePerMaun: number;
  pendingBalance: number;
  isActive: boolean;
  createdAt: string;
}

export interface BuyerCreate {
  name: string;
  phone?: string;
  defaultProductId: number;
  pricePerMaun: number;
}

export interface Transaction {
  id: number;
  partyName: string;
  productName: string;
  weightMaun: number;
  weightKg: number;
  pricePerMaun: number;
  totalAmount: number;
  transactionDate: string;
  notes?: string;
}

export interface SupplierTransactionCreate {
  supplierId: number;
  productId: number;
  weightMaun: number;
  transactionDate?: string;
  notes?: string;
}

export interface BuyerTransactionCreate {
  buyerId: number;
  productId: number;
  weightMaun: number;
  transactionDate?: string;
  notes?: string;
}

export interface Payment {
  id: number;
  partyType: string;
  partyId: number;
  partyName: string;
  amount: number;
  paymentDate: string;
  notes?: string;
}

export interface PaymentCreate {
  partyType: string;
  partyId: number;
  amount: number;
  paymentDate?: string;
  notes?: string;
}

export interface Dashboard {
  totalSuppliers: number;
  totalBuyers: number;
  totalSupplyAmount: number;
  totalSalesAmount: number;
  totalPaymentsToSuppliers: number;
  totalPaymentsFromBuyers: number;
  totalSupplierPendingBalance: number;
  totalBuyerPendingBalance: number;
  recentSupplierTransactions: Transaction[];
  recentBuyerTransactions: Transaction[];
}
