export enum AuditStatus {
  NORMAL = 'Normal',
  WARNING = 'Warning',
  CRITICAL = 'Critical'
}

export enum AssetStatus {
  ONLINE = 'Online',
  OFFLINE = 'Offline',
  MISSING = 'Missing'
}

export enum YOLOStatus {
  ITEM_DETECTED = 'Item',
  EMPTY = 'Empty',
  ANOMALY = 'Anomaly'
}

export interface Transaction {
  id: string;
  datePO: string; // YYYY-MM-DD
  dateRR: string; // YYYY-MM-DD
  accountCode: string;
  realValueUSD: number;
  budgetPaguUSD: number;
  approvingUser: string;
  receivingUser: string;
  anomalyScore: number; // -1 to 1 (Isolation Forest output simulation)
  description: string;
}

export interface Asset {
  tagId: string;
  name: string;
  category: 'IT' | 'Furniture' | 'Machinery';
  lastOnline: string;
  location: string;
  status: AssetStatus;
  yoloStatus: YOLOStatus;
  imageUrl?: string;
}

export interface Alert {
  id: string;
  type: 'FRAUD' | 'SOD_VIOLATION' | 'CUT_OFF' | 'BUDGET' | 'ASSET_MISSING' | 'STOCK_DISCREPANCY';
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  message: string;
  timestamp: string;
  relatedEntityId: string;
  isResolved: boolean;
}