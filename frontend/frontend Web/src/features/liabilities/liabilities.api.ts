import { apiRequest } from "../../lib/http-client";
import { getAuthSession } from "../../lib/auth-session";

export type LiabilityType = "LOAN" | "MORTGAGE" | "CREDIT_CARD" | "OTHER";
export type Liability = {
  id: number;
  name: string;
  type: LiabilityType;
  principalAmount: number;
  remainingBalance: number;
  interestRate: number;
  dueDate: string | null;
};

export function getLiabilities() {
  return apiRequest<Liability[]>(`/api/liabilities`);
}

export function createLiability(payload: Omit<Liability, "id">) {
  const userId = getAuthSession()?.user.id;
  if (!userId) throw new Error("Votre session a expiré.");
  return apiRequest<Liability>("/api/liabilities", { method: "POST", body: JSON.stringify({ userId, ...payload }) });
}

export function deleteLiability(id: number) {
  return apiRequest<void>(`/api/liabilities/${id}`, { method: "DELETE" });
}
