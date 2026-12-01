import { useEffect, useState, type FormEvent } from "react";
import { MoneyValue } from "../components/money-value";
import { LoadingSkeleton } from "../components/loading-skeleton";
import { EmptyState } from "../components/empty-state";
import { ErrorState } from "../components/error-state";
import { createAsset, deleteAsset, getAssets, type AssetType } from "../features/property/property.api";
import { getAuthSession } from "../lib/auth-session";

const LABELS: Record<AssetType, string> = { REAL_ESTATE: "Immobilier", VEHICLE: "Véhicule", PRECIOUS_METAL: "Métaux précieux", BUSINESS: "Entreprise", OTHER: "Autre" };

export function PropertyPage() {
  const session = getAuthSession(); const userId = session?.user.id; const currency = session?.user.currency ?? "MGA";
  const [items, setItems] = useState<Awaited<ReturnType<typeof getAssets>>>([]);
  const [loading, setLoading] = useState(true); const [error, setError] = useState(""); const [refresh, setRefresh] = useState(0);
  const [open, setOpen] = useState(false); const [name, setName] = useState(""); const [type, setType] = useState<AssetType>("REAL_ESTATE"); const [value, setValue] = useState("");
  useEffect(() => {
    if (!userId) return;
    let active = true; setLoading(true);
    getAssets(userId).then((data) => { if (active) setItems(data); }).catch((e: unknown) => { if (active) setError(e instanceof Error ? e.message : "Chargement impossible."); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [userId, refresh]);
  async function submit(e: FormEvent) { e.preventDefault(); if (!userId) return; try { await createAsset({ userId, name: name.trim(), type, value: Number(value) }); setOpen(false); setName(""); setValue(""); setRefresh((v) => v + 1); } catch (e) { setError(e instanceof Error ? e.message : "Création impossible."); } }
  const total = items.reduce((sum, item) => sum + item.value, 0);
  return <div className="page"><header className="page-header"><div><p className="page-breadcrumb">Patrimoine / Immobilier</p><h1>Biens immobiliers et actifs</h1><p className="page-subtitle">Regroupez les actifs matériels hors comptes bancaires.</p></div><button className="button" type="button" onClick={() => setOpen((v) => !v)}>{open ? "Annuler" : "Ajouter un actif"}</button></header>
    {open ? <form className="card form-grid" onSubmit={submit}><label className="auth-field">Nom<input required value={name} onChange={(e) => setName(e.target.value)} /></label><label className="auth-field">Type<select value={type} onChange={(e) => setType(e.target.value as AssetType)}>{Object.entries(LABELS).map(([v,l]) => <option key={v} value={v}>{l}</option>)}</select></label><label className="auth-field">Valeur estimée<input required type="number" min="0" step="0.01" value={value} onChange={(e) => setValue(e.target.value)} /></label><button className="button" type="submit">Enregistrer</button></form> : null}
    {loading ? <LoadingSkeleton lines={5} /> : error ? <ErrorState title="Impossible de charger vos actifs" message={error} onRetry={() => setRefresh((v) => v + 1)} /> : <>{items.length ? <><section className="card summary-card"><p className="summary-card__label">Valeur totale estimée</p><MoneyValue amount={total} currency={currency} className="summary-card__value" /></section><ul className="item-list">{items.map((item) => <li className="card item-card" key={item.id}><div><p className="item-card__title">{item.name}</p><p className="item-card__meta">{LABELS[item.type]} · Valeur indicative</p></div><div className="item-card__side"><MoneyValue amount={item.value} currency={currency} className="item-card__amount" /><button className="text-button" type="button" onClick={() => { void deleteAsset(item.id).then(() => setRefresh((v) => v + 1)); }}>Supprimer</button></div></li>)}</ul></> : <EmptyState title="Aucun actif enregistré" message="Ajoutez un bien pour inclure sa valeur dans votre patrimoine." />}</>}
  </div>;
}
