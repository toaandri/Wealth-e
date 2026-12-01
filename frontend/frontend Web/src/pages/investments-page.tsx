import { useEffect, useState, type FormEvent } from "react";
import { MoneyValue } from "../components/money-value";
import { LoadingSkeleton } from "../components/loading-skeleton";
import { EmptyState } from "../components/empty-state";
import { ErrorState } from "../components/error-state";
import { createInvestment, deleteInvestment, getInvestments, type InvestmentType } from "../features/investments/investments.api";
import { getAuthSession } from "../lib/auth-session";

const LABELS: Record<InvestmentType, string> = {
  STOCK: "Actions", BOND: "Obligations", CRYPTO: "Crypto-actifs", FUND: "Fonds",
  REAL_ESTATE: "Immobilier coté", OTHER: "Autre",
};

export function InvestmentsPage() {
  const session = getAuthSession();
  const userId = session?.user.id;
  const currency = session?.user.currency ?? "MGA";
  const [items, setItems] = useState<Awaited<ReturnType<typeof getInvestments>>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState("");
  const [type, setType] = useState<InvestmentType>("STOCK");
  const [invested, setInvested] = useState("");
  const [value, setValue] = useState("");

  useEffect(() => {
    if (!userId) return;
    let active = true;
    setLoading(true);
    getInvestments(userId).then((data) => { if (active) setItems(data); })
      .catch((e: unknown) => { if (active) setError(e instanceof Error ? e.message : "Chargement impossible."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [userId, refresh]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!userId) return;
    try {
      await createInvestment({ userId, name: name.trim(), type, investedAmount: Number(invested), currentValue: Number(value) });
      setName(""); setInvested(""); setValue(""); setFormOpen(false); setRefresh((v) => v + 1);
    } catch (e) { setError(e instanceof Error ? e.message : "Création impossible."); }
  }

  async function remove(id: number) {
    await deleteInvestment(id); setRefresh((v) => v + 1);
  }

  const investedTotal = items.reduce((sum, item) => sum + item.investedAmount, 0);
  const valueTotal = items.reduce((sum, item) => sum + item.currentValue, 0);

  return (
    <div className="page">
      <header className="page-header">
        <div><p className="page-breadcrumb">Patrimoine / Investissements</p><h1>Investissements</h1><p className="page-subtitle">Suivez vos placements et votre performance.</p></div>
        <button className="button" type="button" onClick={() => setFormOpen((v) => !v)}>{formOpen ? "Annuler" : "Ajouter"}</button>
      </header>
      {formOpen ? <form className="card form-grid" onSubmit={submit}>
        <label className="auth-field">Nom<input required value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label className="auth-field">Catégorie<select value={type} onChange={(e) => setType(e.target.value as InvestmentType)}>{Object.entries(LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
        <label className="auth-field">Montant investi<input required type="number" min="0" step="0.01" value={invested} onChange={(e) => setInvested(e.target.value)} /></label>
        <label className="auth-field">Valeur actuelle<input required type="number" min="0" step="0.01" value={value} onChange={(e) => setValue(e.target.value)} /></label>
        <button className="button" type="submit">Enregistrer</button>
      </form> : null}
      {loading ? <LoadingSkeleton lines={5} /> : error ? <ErrorState title="Impossible de charger les investissements" message={error} onRetry={() => setRefresh((v) => v + 1)} /> : (
        <>
          <section className="summary-grid">
            <article className="card summary-card"><p className="summary-card__label">Valeur investie</p><MoneyValue amount={investedTotal} currency={currency} className="summary-card__value" /></article>
            <article className="card summary-card"><p className="summary-card__label">Valeur actuelle</p><MoneyValue amount={valueTotal} currency={currency} className="summary-card__value" /></article>
            <article className="card summary-card"><p className="summary-card__label">Plus ou moins-value</p><MoneyValue amount={valueTotal - investedTotal} currency={currency} className="summary-card__value" /></article>
          </section>
          {items.length === 0 ? <EmptyState title="Aucun investissement" message="Ajoutez votre premier placement." /> : <ul className="item-list">{items.map((item) => <li className="card item-card" key={item.id}>
            <div><p className="item-card__title">{item.name}</p><p className="item-card__meta">{LABELS[item.type]} · Performance {item.gainLossPercent?.toFixed(2) ?? "0.00"}%</p></div>
            <div className="item-card__side"><MoneyValue amount={item.currentValue} currency={currency} className="item-card__amount" /><button className="text-button" type="button" onClick={() => void remove(item.id)}>Supprimer</button></div>
          </li>)}</ul>}
        </>
      )}
    </div>
  );
}
