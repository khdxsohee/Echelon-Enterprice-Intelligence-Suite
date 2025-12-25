
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  sales: number;
}

export interface SaleRecord {
  id: string;
  date: string;
  amount: number;
  customerName: string;
  productId: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  totalSpent: number;
  status: 'active' | 'inactive';
}

export interface BusinessAnalytics {
  totalRevenue: number;
  totalOrders: number;
  topProduct: string;
  growthRate: number;
}

export type ViewType = 'dashboard' | 'inventory' | 'sales' | 'customers' | 'ai-consultant';
