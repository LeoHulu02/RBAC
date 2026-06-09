export interface FinanceSummary {
  period: string;
  revenue: number;
  expenses: number;
  netProfit: number;
  budgetUtilization: number;
}

export interface AuditLog {
  id: string;
  actor: string;
  action: string;
  target: string;
  timestamp: string;
  severity: "info" | "warning" | "success";
}
