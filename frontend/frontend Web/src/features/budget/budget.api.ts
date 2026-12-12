import { apiRequest } from "../../lib/http-client";
import { getAuthSession } from "../../lib/auth-session";

export type BudgetPeriod = "MONTHLY" | "YEARLY";
export type Budget = {
  id: number;
  name: string;
  amount: number;
  period: BudgetPeriod;
  startDate: string;
  endDate: string;
  spent: number;
  remaining: number;
};

export function getBudgets() {
  return apiRequest<Budget[]>(`/api/budgets`);
}

export function createBudget(payload: Omit<Budget, "id" | "spent" | "remaining">) {
  const userId = getAuthSession()?.user.id;
  if (!userId) throw new Error("Votre session a expiré.");
  return apiRequest<Budget>("/api/budgets", { method: "POST", body: JSON.stringify({ userId, ...payload }) });
}

export function deleteBudget(id: number) {
  return apiRequest<void>(`/api/budgets/${id}`, { method: "DELETE" });
}
