import { useState } from "react";

type ConnectionStatus = "connected" | "expired" | "syncing";

export function ConnectionsPage() {
  const [status,setStatus]=useState<ConnectionStatus>("connected"); const [lastSync,setLastSync]=useState("Simulation locale prête");
  function sync(){setStatus("syncing");setLastSync("Synchronisation en cours…");window.setTimeout(()=>{setStatus("connected");setLastSync(`Dernière synchronisation : ${new Date().toLocaleString("fr-FR")}`)},700)}
  function expire(){setStatus("expired");setLastSync("Autorisation expirée · reconnectez votre compte simulé")}
  return <div className="page"><header className="page-header"><div><p className="page-breadcrumb">Intégrations / Connexions</p><h1>Connexions</h1><p className="page-subtitle">Simulateur bancaire local, sans accès à vos vrais comptes.</p></div></header><section className="card connection-card"><div className="connection-logo" aria-hidden="true">W</div><div><p className="item-card__title">Compte synthétique Wealth-e</p><p className="item-card__meta">{lastSync}</p></div><span className={`connection-status connection-status--${status}`}>{status==="connected"?"Connecté":status==="syncing"?"Synchronisation":"Autorisation requise"}</span><div className="connection-actions"><button className="button" type="button" onClick={sync} disabled={status==="syncing"}>{status==="syncing"?"Synchronisation…":"Synchroniser"}</button><button className="button button--secondary" type="button" onClick={expire}>Simuler l’expiration</button></div></section></div>;
}
