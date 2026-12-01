import { apiRequest } from "../../lib/http-client";

export type LiabilityType = "LOAN" | "MORTGAGE" | "CREDIT_CARD" | "OTHER";
export type Liability = {
  id: number;
  userId: number;
  name: string;
  type: LiabilityType;
  principalAmount: number;
  remainingBalance: number;
  interestRate: number;
  dueDate: string | null;
};

export function getLiabilities(userId: number) {
  return apiRequest<Liability[]>(`/api/liabilities?userId=${userId}`);
}

export function createLiability(payload: Omit<Liability, "id">) {
  return apiRequest<Liability>("/api/liabilities", { method: "POST", body: JSON.stringify(payload) });
}

export function deleteLiability(id: number) {
  return apiRequest<void>(`/api/liabilities/${id}`, { method: "DELETE" });
}
