import { uniqueId } from 'lodash';
import type { Invoice } from '../store/slices/invoiceSlice';
import type { UserRole } from '../store/slices/authSlice';

const todayStr = new Date().toISOString().split('T')[0];

export const mockInvoices: Invoice[] = [
  { id: 'BMH-001', clientName: 'City Hospital', amount: 45000, status: 'Paid', dueDate: '2025-02-01', issuedDate: todayStr },
  { id: 'BMH-002', clientName: 'General Med', amount: 12500, status: 'Pending', dueDate: '2025-02-15', issuedDate: todayStr },
  { id: 'BMH-003', clientName: 'CarePlus Clinic', amount: 2300, status: 'Overdue', dueDate: '2025-01-20', issuedDate: '2024-12-20' },
  { id: 'BMH-004', clientName: 'Apex Health', amount: 78000, status: 'Paid', dueDate: '2025-02-05', issuedDate: todayStr },
  { id: 'BMH-005', clientName: 'MediCore', amount: 5600, status: 'Pending', dueDate: '2025-02-25', issuedDate: todayStr },
  { id: 'BMH-006', clientName: 'Unity Care', amount: 34000, status: 'Paid', dueDate: '2025-01-28', issuedDate: '2024-12-28' },
  { id: 'BMH-007', clientName: 'Rapid Response', amount: 1200, status: 'Overdue', dueDate: '2025-01-10', issuedDate: '2024-12-10' },
  { id: 'BMH-008', clientName: 'Wellness Center', amount: 9500, status: 'Pending', dueDate: '2025-03-01', issuedDate: '2025-02-01' },
  { id: 'BMH-009', clientName: 'Trust Health', amount: 5100, status: 'Paid', dueDate: '2025-02-02', issuedDate: todayStr },
  { id: 'BMH-010', clientName: 'VitaLife', amount: 18000, status: 'Pending', dueDate: '2025-02-20', issuedDate: todayStr },
  { id: 'BMH-011', clientName: 'Global Cure', amount: 4200, status: 'Overdue', dueDate: '2025-01-15', issuedDate: '2024-12-15' },
  { id: 'BMH-012', clientName: 'Prime Care', amount: 28000, status: 'Paid', dueDate: '2025-01-30', issuedDate: '2024-12-30' },
  { id: 'BMH-013', clientName: 'Health First', amount: 6700, status: 'Pending', dueDate: '2025-02-28', issuedDate: todayStr },
  { id: 'BMH-014', clientName: 'Metro Hospital', amount: 55000, status: 'Paid', dueDate: '2025-02-10', issuedDate: '2025-01-10' },
  { id: 'Family Clinic', clientName: 'Family Clinic', amount: 3200, status: 'Overdue', dueDate: '2025-01-05', issuedDate: '2024-12-05' },
  { id: 'BMH-016', clientName: 'Urban Med', amount: 8900, status: 'Pending', dueDate: '2025-03-05', issuedDate: '2025-02-05' },
  { id: 'BMH-017', clientName: 'Rural Health', amount: 11000, status: 'Paid', dueDate: '2025-02-12', issuedDate: '2025-01-12' },
  { id: 'BMH-018', clientName: 'Elite Surgery', amount: 120000, status: 'Pending', dueDate: '2025-03-10', issuedDate: '2025-02-10' },
  { id: 'BMH-019', clientName: 'Hope Clinic', amount: 2500, status: 'Overdue', dueDate: '2025-01-25', issuedDate: '2024-12-25' },
  { id: 'BMH-020', clientName: 'LifeSpring', amount: 14500, status: 'Paid', dueDate: '2025-02-08', issuedDate: '2025-01-08' },
  { id: 'BMH-021', clientName: 'NuGen Med', amount: 7600, status: 'Pending', dueDate: '2025-02-22', issuedDate: '2025-01-22' },
  { id: 'BMH-022', clientName: 'Pioneer Health', amount: 31000, status: 'Paid', dueDate: '2025-01-25', issuedDate: '2024-12-25' },
  { id: 'BMH-023', clientName: 'SilverLine', amount: 4900, status: 'Overdue', dueDate: '2025-01-12', issuedDate: '2024-12-12' },
  { id: 'BMH-024', clientName: 'BlueCross', amount: 9200, status: 'Pending', dueDate: '2025-03-08', issuedDate: '2025-02-08' },
  { id: 'BMH-025', clientName: 'RedShield', amount: 6300, status: 'Paid', dueDate: '2025-02-18', issuedDate: '2025-01-18' },
  { id: 'BMH-026', clientName: 'GreenLeaf', amount: 17500, status: 'Pending', dueDate: '2025-02-26', issuedDate: '2025-01-26' },
  { id: 'BMH-027', clientName: 'WhiteDove', amount: 3800, status: 'Overdue', dueDate: '2025-01-18', issuedDate: '2024-12-18' },
  { id: 'BMH-028', clientName: 'GoldenAge', amount: 26000, status: 'Paid', dueDate: '2025-01-22', issuedDate: '2024-12-22' },
  { id: 'BMH-029', clientName: 'Sunrise Care', amount: 7100, status: 'Pending', dueDate: '2025-02-24', issuedDate: '2025-01-24' },
  { id: 'BMH-030', clientName: 'Sunset Home', amount: 53000, status: 'Paid', dueDate: '2025-02-14', issuedDate: '2025-01-14' },
];

export const mockService = {
  getInvoices: (): Promise<Invoice[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockInvoices), 800);
    });
  },

  getInvoicesPaginated: (page: number, pageSize: number): Promise<{ data: Invoice[], total: number }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const start = page * pageSize;
        const end = start + pageSize;
        const data = mockInvoices.slice(start, end);
        resolve({
          data,
          total: mockInvoices.length
        });
      }, 800);
    });
  },

  getDashboardStats: (): Promise<{ all: number, pending: number, paid: number, overdue: number }> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                all: mockInvoices.length,
                pending: mockInvoices.filter(i => i.status === 'Pending').length,
                paid: mockInvoices.filter(i => i.status === 'Paid').length,
                overdue: mockInvoices.filter(i => i.status === 'Overdue').length,
            });
        }, 500);
    });
  },

  getTodayInvoices: (): Promise<Invoice[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(mockInvoices.filter(i => i.issuedDate === todayStr));
        }, 500);
    });
  },

  getInvoiceDetails: (id: string): Promise<Invoice | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockInvoices.find(inv => inv.id === id)), 500);
    });
  },

  initiatePayment: (id: string, amount: number): Promise<{ success: boolean; message: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Processing payment of $${amount} for ${id}`);
        resolve({ success: true, message: 'Payment processed successfully' });
      }, 1500);
    });
  },

  login: (role: UserRole): Promise<any> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: uniqueId(),
          name: role === 'Admin' ? 'Administrator' : 'Standard User',
          email: role === 'Admin' ? 'admin@example.com' : 'user@example.com',
          role: role,
          avatar: '',
        });
      }, 1000);
    });
  },

  loginWithCredentials: (email: string, password: string): Promise<any> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (email === 'admin@example.com' && password === 'admin123') {
                resolve({
                    data: {
                        token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.fake_admin_token",
                        refreshToken: "fake_admin_refresh_token",
                        user: {
                            id: 'admin_001',
                            name: 'Admin User',
                            email: 'admin@example.com',
                            role: { name: 'Masters' },
                            avatar: ''
                        }
                    }
                });
            } else if (email === 'user@example.com' && password === 'user123') {
                 resolve({
                    data: {
                        token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.fake_user_token",
                        refreshToken: "fake_user_refresh_token",
                        user: {
                            id: 'user_001',
                            name: 'Standard User',
                            email: 'user@example.com',
                            role: { name: 'User' },
                            avatar: ''
                        }
                    }
                });
            } else {
                reject(new Error("Invalid credentials"));
            }
        }, 1000);
    });
  }
};
