import { apiRequest } from "../../lib/http-client";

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

export function createInvestment(payload: Omit<Investment, "id">) {
  return apiRequest<Investment>("/api/investments", { method: "POST", body: JSON.stringify(payload) });
}

export function deleteInvestment(id: number) {
  return apiRequest<void>(`/api/investments/${id}`, { method: "DELETE" });
}
