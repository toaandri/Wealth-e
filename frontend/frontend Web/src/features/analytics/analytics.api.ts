import { apiRequest } from "../../lib/http-client";

export type Analytics = {
  totalIncome: number;
  totalExpenses: number;
  netCashFlow: number;
  expensesByCategory: Array<{ category: string; amount: number }>;
  monthly: Array<{ month: string; income: number; expenses: number; net: number }>;
};

export function getAnalytics() {
  return apiRequest<Analytics>(`/api/analytics`);
}
