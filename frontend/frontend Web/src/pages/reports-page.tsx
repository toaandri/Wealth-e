import { useState } from "react";
import { getAnalytics } from "../features/analytics/analytics.api";
import { getAuthSession } from "../lib/auth-session";

export function ReportsPage() {
  const [status,setStatus]=useState(""); const [working,setWorking]=useState(false);
  async function downloadCsv(){
    const session=getAuthSession(); if(!session)return;
    setWorking(true); setStatus("");
    try{
      const data=await getAnalytics(session.user.id);
      const rows=[["Indicateur","Montant","Devise"],["Revenus",String(data.totalIncome),session.user.currency],["Dépenses",String(data.totalExpenses),session.user.currency],["Flux net",String(data.netCashFlow),session.user.currency],[],["Catégorie","Montant","Devise"],...data.expensesByCategory.map(v=>[v.category||"Non catégorisé",String(v.amount),session.user.currency])];
      const csv=rows.map(row=>row.map(cell=>`"${String(cell??"").replace(/"/g,'""')}"`).join(",")).join("\n");
      const url=URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"})); const anchor=document.createElement("a"); anchor.href=url; anchor.download=`wealth-e-rapport-${new Date().toISOString().slice(0,10)}.csv`; anchor.click(); URL.revokeObjectURL(url); setStatus("Rapport CSV téléchargé.");
    }catch(e){setStatus(e instanceof Error?e.message:"Impossible de générer le rapport.");}finally{setWorking(false)}
  }
  return <div className="page"><header className="page-header"><div><p className="page-breadcrumb">Patrimoine / Rapports</p><h1>Rapports</h1><p className="page-subtitle">Exportez une synthèse reproductible de vos données.</p></div></header><section className="card report-card"><div><p className="item-card__title">Synthèse financière CSV</p><p className="item-card__meta">Revenus, dépenses, flux net et dépenses par catégorie.</p></div><button className="button" type="button" onClick={()=>void downloadCsv()} disabled={working}>{working?"Préparation…":"Télécharger le CSV"}</button>{status?<p role="status" className="page-note">{status}</p>:null}</section></div>;
}
