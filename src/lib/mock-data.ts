// Mock authentication data and types
export type UserRole = "Super Admin" | "Admin" | "Accountant" | "Production Manager" | "Sales Manager" | "Dispatch Manager" | "Employee";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  company: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
}

// Mock user login data
export const mockUsers: Record<string, { password: string; user: User }> = {
  "admin@factoryerp.com": {
    password: "admin123",
    user: {
      id: "1",
      email: "admin@factoryerp.com",
      name: "Rajesh Kumar",
      role: "Super Admin",
      company: "Shree Vishnu Traders",
    },
  },
  "sales@factoryerp.com": {
    password: "sales123",
    user: {
      id: "2",
      email: "sales@factoryerp.com",
      name: "Priya Singh",
      role: "Sales Manager",
      company: "Shree Vishnu Traders",
    },
  },
};

// Mock dashboard data
export const dashboardKPIs = {
  todaysSales: { value: "₹18,45,000", change: "+12.4%", trend: "up" },
  monthlySales: { value: "₹52,30,000", change: "+8.2%", trend: "up" },
  outstandingAmount: { value: "₹42,80,000", change: "-4.2%", trend: "down" },
  paymentsReceived: { value: "₹35,60,000", change: "+18.5%", trend: "up" },
  pendingOrders: { value: "19", change: "-3", trend: "down" },
  productionToday: { value: "12,480 pcs", change: "+6.8%", trend: "up" },
  inventoryValue: { value: "₹28,50,000", change: "+2.1%", trend: "up" },
  dispatchToday: { value: "14", change: "+5", trend: "up" },
};

// Mock orders data
export const mockOrders = [
  {
    id: "ORD-001",
    customer: "Apex Infrastructure",
    product: "Paver Block 60x60",
    quantity: 4200,
    amount: 3280000,
    status: "Pending",
    date: "2026-06-25",
  },
  {
    id: "ORD-002",
    customer: "Blue Ridge Constructions",
    product: "Chequered Tile 300x300",
    quantity: 2100,
    amount: 1924000,
    status: "Production",
    date: "2026-06-24",
  },
  {
    id: "ORD-003",
    customer: "Kiran Constructions",
    product: "Hollow Block 200x100",
    quantity: 5600,
    amount: 4100000,
    status: "Dispatch",
    date: "2026-06-23",
  },
];

// Mock customers
export const mockCustomers = [
  {
    id: "CUST-001",
    name: "Apex Infrastructure",
    phone: "+91-9876543210",
    gst: "18AABCT5055K1Z0",
    email: "contact@apex.com",
    address: "Mumbai, Maharashtra",
    outstanding: 3280000,
    creditLimit: 5000000,
    status: "Active",
  },
  {
    id: "CUST-002",
    name: "Blue Ridge Constructions",
    phone: "+91-9876543211",
    gst: "27AABCT5055K1Z1",
    email: "info@blueridge.com",
    address: "Pune, Maharashtra",
    outstanding: 1924000,
    creditLimit: 3000000,
    status: "Active",
  },
];

// Mock inventory
export const mockInventory = [
  {
    id: "INV-001",
    product: "Paver Block 60x60",
    stock: 15420,
    unit: "pcs",
    reorderLevel: 5000,
    status: "Healthy",
  },
  {
    id: "INV-002",
    product: "Chequered Tile 300x300",
    stock: 8340,
    unit: "pcs",
    reorderLevel: 3000,
    status: "Healthy",
  },
  {
    id: "INV-003",
    product: "Hollow Block 200x100",
    stock: 2100,
    unit: "pcs",
    reorderLevel: 5000,
    status: "Low Stock",
  },
];
