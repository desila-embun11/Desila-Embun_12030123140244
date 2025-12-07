import { Transaction, Asset, Alert, AuditStatus, AssetStatus, YOLOStatus } from './types';

// Phase 2.1: Mock Data for Anomaly Detection (Isolation Forest Simulation)
// Includes normal transactions and outliers (high value, budget overruns)
export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'TRX-1001',
    datePO: '2023-10-01',
    dateRR: '2023-10-05',
    accountCode: '521811',
    realValueUSD: 1500,
    budgetPaguUSD: 5000,
    approvingUser: 'USER_A',
    receivingUser: 'USER_B',
    anomalyScore: 0.1, // Normal
    description: 'Office Supplies Bulk'
  },
  {
    id: 'TRX-1002',
    datePO: '2023-10-10',
    dateRR: '2023-10-12',
    accountCode: '521811',
    realValueUSD: 4800,
    budgetPaguUSD: 5000,
    approvingUser: 'USER_A',
    receivingUser: 'USER_C',
    anomalyScore: -0.85, // High Anomaly (Close to budget limit)
    description: 'High End Laptops x2'
  },
  {
    id: 'TRX-1003', // Phase 3: SoD Violation (Approver == Receiver)
    datePO: '2023-10-15',
    dateRR: '2023-10-16',
    accountCode: '521811',
    realValueUSD: 2500,
    budgetPaguUSD: 10000,
    approvingUser: 'USER_D',
    receivingUser: 'USER_D', // VIOLATION
    anomalyScore: -0.6,
    description: 'Network Switches'
  },
  {
    id: 'TRX-1004', // Phase 3: Cut-Off Violation (Late Receiving)
    datePO: '2023-09-01',
    dateRR: '2023-11-20', // VIOLATION (> 30 days)
    accountCode: '521811',
    realValueUSD: 800,
    budgetPaguUSD: 2000,
    approvingUser: 'USER_E',
    receivingUser: 'USER_F',
    anomalyScore: 0.05,
    description: 'Printer Toner'
  },
  {
    id: 'TRX-1005', // Phase 3: Budget Overrun
    datePO: '2023-10-20',
    dateRR: '2023-10-25',
    accountCode: '521811',
    realValueUSD: 6000,
    budgetPaguUSD: 5000, // VIOLATION
    approvingUser: 'USER_A',
    receivingUser: 'USER_B',
    anomalyScore: -0.95, // Critical Anomaly
    description: 'Server Rack Cabinet'
  },
  {
    id: 'TRX-1006',
    datePO: '2023-10-22',
    dateRR: '2023-10-24',
    accountCode: '521811',
    realValueUSD: 200,
    budgetPaguUSD: 5000,
    approvingUser: 'USER_G',
    receivingUser: 'USER_H',
    anomalyScore: 0.2,
    description: 'Cables & Connectors'
  }
];

// Phase 4: Mock Data for Assets (IoT & Computer Vision)
export const MOCK_ASSETS: Asset[] = [
  {
    tagId: 'AST-001',
    name: 'MacBook Pro 16"',
    category: 'IT',
    lastOnline: '2023-10-26T10:00:00Z',
    location: 'HQ-Floor-2',
    status: AssetStatus.ONLINE,
    yoloStatus: YOLOStatus.ITEM_DETECTED,
    imageUrl: 'https://picsum.photos/200/200'
  },
  {
    tagId: 'AST-002',
    name: 'Dell Precision Tower',
    category: 'IT',
    lastOnline: '2023-08-15T09:30:00Z', // Old date
    location: 'HQ-ServerRoom',
    status: AssetStatus.MISSING, // Trigger Alert
    yoloStatus: YOLOStatus.EMPTY,
    imageUrl: 'https://picsum.photos/201/201'
  },
  {
    tagId: 'AST-003',
    name: 'Warehouse Shelf A1',
    category: 'Machinery',
    lastOnline: '2023-10-27T08:00:00Z',
    location: 'WH-Zone-1',
    status: AssetStatus.ONLINE,
    yoloStatus: YOLOStatus.EMPTY, // Logic: System says stock > 0, Vision says Empty -> Anomaly
    imageUrl: 'https://picsum.photos/202/202'
  }
];

export const INITIAL_ALERTS: Alert[] = [
  {
    id: 'ALT-001',
    type: 'FRAUD',
    severity: 'HIGH',
    message: 'High Anomaly Score detected (-0.95) for TRX-1005: Budget Overrun',
    timestamp: '2023-10-25T14:30:00Z',
    relatedEntityId: 'TRX-1005',
    isResolved: false
  },
  {
    id: 'ALT-002',
    type: 'SOD_VIOLATION',
    severity: 'HIGH',
    message: 'Segregation of Duties Violation: Approver equals Receiver',
    timestamp: '2023-10-16T09:15:00Z',
    relatedEntityId: 'TRX-1003',
    isResolved: false
  },
  {
    id: 'ALT-003',
    type: 'ASSET_MISSING',
    severity: 'MEDIUM',
    message: 'Asset AST-002 offline for > 60 days',
    timestamp: '2023-10-27T08:00:00Z',
    relatedEntityId: 'AST-002',
    isResolved: false
  }
];