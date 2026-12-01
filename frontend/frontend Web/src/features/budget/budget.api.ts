import { apiRequest } from "../../lib/http-client";

export type BudgetPeriod = "MONTHLY" | "YEARLY";
export type Budget = {
  id: number;
  userId: number;
  name: string;
  amount: number;
  period: BudgetPeriod;
  startDate: string;
  endDate: string;
  spent: number;
  remaining: number;
};

export function getBudgets(userId: number) {
  return apiRequest<Budget[]>(`/api/budgets?userId=${userId}`);
}

export function createBudget(payload: Omit<Budget, "id" | "spent" | "remaining">) {
  return apiRequest<Budget>("/api/budgets", { method: "POST", body: JSON.stringify(payload) });
}

export function deleteBudget(id: number) {
  return apiRequest<void>(`/api/budgets/${id}`, { method: "DELETE" });
}
