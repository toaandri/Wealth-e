import { apiRequest } from "../../lib/http-client";

export type AssetType = "REAL_ESTATE" | "VEHICLE" | "PRECIOUS_METAL" | "BUSINESS" | "OTHER";
export type Asset = { id: number; name: string; type: AssetType; value: number };

export function getAssets() {
  return apiRequest<Asset[]>(`/api/assets`);
}

export function createAsset(payload: Omit<Asset, "id">) {
  return apiRequest<Asset>("/api/assets", { method: "POST", body: JSON.stringify(payload) });
}

export function deleteAsset(id: number) {
  return apiRequest<void>(`/api/assets/${id}`, { method: "DELETE" });
}
