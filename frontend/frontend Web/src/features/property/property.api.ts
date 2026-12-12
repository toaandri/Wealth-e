import { apiRequest } from "../../lib/http-client";
import { getAuthSession } from "../../lib/auth-session";

export type AssetType = "REAL_ESTATE" | "VEHICLE" | "PRECIOUS_METAL" | "BUSINESS" | "OTHER";
export type Asset = { id: number; name: string; type: AssetType; value: number };

export function getAssets() {
  return apiRequest<Asset[]>(`/api/assets`);
}

export function createAsset(payload: Omit<Asset, "id">) {
  const userId = getAuthSession()?.user.id;
  if (!userId) throw new Error("Votre session a expiré.");
  return apiRequest<Asset>("/api/assets", { method: "POST", body: JSON.stringify({ userId, ...payload }) });
}

export function deleteAsset(id: number) {
  return apiRequest<void>(`/api/assets/${id}`, { method: "DELETE" });
}
