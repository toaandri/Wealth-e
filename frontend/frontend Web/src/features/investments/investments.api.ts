import { apiRequest } from "../../lib/http-client";
import { getAuthSession } from "../../lib/auth-session";

export type InvestmentType = "STOCK" | "BOND" | "CRYPTO" | "FUND" | "REAL_ESTATE" | "OTHER";
export type Investment = {
  id: number;
  name: string;
  type: InvestmentType;
  investedAmount: number;
  currentValue: number;
  gainLoss: number;
  gainLossPercent: number;
};

export function getInvestments() {
  return apiRequest<Investment[]>(`/api/investments`);
}

export function createInvestment(payload: Pick<Investment, "name" | "type" | "investedAmount" | "currentValue">) {
  const userId = getAuthSession()?.user.id;
  if (!userId) throw new Error("Votre session a expiré.");
  return apiRequest<Investment>("/api/investments", { method: "POST", body: JSON.stringify({ userId, ...payload }) });
}

export function deleteInvestment(id: number) {
  return apiRequest<void>(`/api/investments/${id}`, { method: "DELETE" });
}
