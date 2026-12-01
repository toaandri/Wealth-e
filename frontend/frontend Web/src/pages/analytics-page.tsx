import { useEffect, useState } from "react";
import { MoneyValue } from "../components/money-value";
import { LoadingSkeleton } from "../components/loading-skeleton";
import { ErrorState } from "../components/error-state";
import { EmptyState } from "../components/empty-state";
import { getAnalytics } from "../features/analytics/analytics.api";
import { getAuthSession } from "../lib/auth-session";

export function AnalyticsPage() {
  const session=getAuthSession(); const userId=session?.user.id; const currency=session?.user.currency??"MGA";
  const [data,setData]=useState<Awaited<ReturnType<typeof getAnalytics>>|null>(null); const [loading,setLoading]=useState(true); const [error,setError]=useState(""); const [refresh,setRefresh]=useState(0);
  useEffect(()=>{if(!userId)return;let active=true;setLoading(true);getAnalytics(userId).then(d=>{if(active)setData(d)}).catch((e:unknown)=>{if(active)setError(e instanceof Error?e.message:"Chargement impossible.")}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[userId,refresh]);
  if(loading)return <div className="page"><LoadingSkeleton lines={6}/></div>;
  if(error||!data)return <div className="page"><ErrorState title="Impossible de charger les analyses" message={error} onRetry={()=>setRefresh(v=>v+1)} /></div>;
  if(!data.monthly.length&&!data.expensesByCategory.length)return <div className="page"><header className="page-header"><div><p className="page-breadcrumb">Patrimoine / Analyses</p><h1>Analyses</h1></div></header><EmptyState title="Pas encore de données suffisantes" message="Ajoutez des transactions pour afficher les tendances." /></div>;
  const max=Math.max(...data.expensesByCategory.map(v=>v.amount),1);
  return <div className="page"><header className="page-header"><div><p className="page-breadcrumb">Patrimoine / Analyses</p><h1>Analyses</h1><p className="page-subtitle">Revenus, dépenses et tendances mensuelles.</p></div></header>
    <section className="summary-grid"><article className="card summary-card"><p className="summary-card__label">Revenus</p><MoneyValue amount={data.totalIncome} currency={currency} className="summary-card__value"/></article><article className="card summary-card"><p className="summary-card__label">Dépenses</p><MoneyValue amount={data.totalExpenses} currency={currency} className="summary-card__value"/></article><article className="card summary-card"><p className="summary-card__label">Flux net</p><MoneyValue amount={data.netCashFlow} currency={currency} className="summary-card__value"/></article></section>
    <section className="dashboard-content-grid"><article className="card"><h2 className="section-title">Dépenses par catégorie</h2>{data.expensesByCategory.length?<ul className="bar-list">{data.expensesByCategory.map(v=><li key={v.category}><div><span>{v.category||"Non catégorisé"}</span><MoneyValue amount={v.amount} currency={currency}/></div><div className="progress-track"><span style={{width:`${v.amount/max*100}%`}} /></div></li>)}</ul>:<p className="page-subtitle">Aucune dépense catégorisée.</p>}</article>
    <article className="card"><h2 className="section-title">Tendance mensuelle</h2><ul className="item-list">{data.monthly.map(v=><li className="card item-card" key={v.month}><div><p className="item-card__title">{v.month}</p><p className="item-card__meta">Revenus <MoneyValue amount={v.income} currency={currency}/> · Dépenses <MoneyValue amount={v.expenses} currency={currency}/></p></div><div className="item-card__side"><MoneyValue amount={v.net} currency={currency} className="item-card__amount"/></div></li>)}</ul></article></section>
  </div>;
}
