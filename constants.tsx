
import React from 'react';

export const ICONS = {
  Dashboard: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
  ),
  Inventory: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
  ),
  Sales: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line></svg>
  ),
  Customers: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
  ),
  AI: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2z"></path><path d="M12 8v4l3 3"></path></svg>
  )
};

export const MOCK_DATA = {
  products: [
    { id: '1', name: 'Ultra Widget', category: 'Electronics', price: 29.99, stock: 45, sales: 120 },
    { id: '2', name: 'Smart Case', category: 'Accessories', price: 15.50, stock: 12, sales: 340 },
    { id: '3', name: 'Pro Cable', category: 'Electronics', price: 9.99, stock: 150, sales: 89 },
    { id: '4', name: 'Ergo Mouse', category: 'Computing', price: 45.00, stock: 22, sales: 45 },
  ],
  customers: [
    { id: 'c1', name: 'John Doe', email: 'john@example.com', totalSpent: 1240, status: 'active' },
    { id: 'c2', name: 'Jane Smith', email: 'jane@smith.org', totalSpent: 850, status: 'active' },
    { id: 'c3', name: 'Bob Wilson', email: 'bob@wilson.net', totalSpent: 320, status: 'inactive' },
  ],
  salesData: [
    { month: 'Jan', revenue: 4500, orders: 120 },
    { month: 'Feb', revenue: 5200, orders: 145 },
    { month: 'Mar', revenue: 4800, orders: 132 },
    { month: 'Apr', revenue: 6100, orders: 168 },
    { month: 'May', revenue: 5900, orders: 155 },
    { month: 'Jun', revenue: 7200, orders: 210 },
  ]
};
