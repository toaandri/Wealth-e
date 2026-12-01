import { apiRequest } from "../../lib/http-client";

export type AssetType = "REAL_ESTATE" | "VEHICLE" | "PRECIOUS_METAL" | "BUSINESS" | "OTHER";
export type Asset = { id: number; userId: number; name: string; type: AssetType; value: number };

export function getAssets(userId: number) {
  return apiRequest<Asset[]>(`/api/assets?userId=${userId}`);
}

export function createAsset(payload: Omit<Asset, "id">) {
  return apiRequest<Asset>("/api/assets", { method: "POST", body: JSON.stringify(payload) });
}

export function deleteAsset(id: number) {
  return apiRequest<void>(`/api/assets/${id}`, { method: "DELETE" });
}
