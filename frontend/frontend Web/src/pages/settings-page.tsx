import { useState } from "react";
import { getAuthSession } from "../lib/auth-session";

export function SettingsPage() {
  const session = getAuthSession();
  const [theme,setTheme]=useState(localStorage.getItem("wealth-e-theme")??"light");
  function updateTheme(value:string){setTheme(value);localStorage.setItem("wealth-e-theme",value);document.documentElement.dataset.theme=value;}
  return <div className="page"><header className="page-header"><div><p className="page-breadcrumb">Compte / Paramètres</p><h1>Paramètres</h1><p className="page-subtitle">Informations de votre espace Wealth-e.</p></div></header><div className="settings-grid"><section className="card"><h2 className="section-title">Profil</h2><dl className="overview-stats"><div><dt>Nom</dt><dd>{session?.user.fullName??"Utilisateur"}</dd></div><div><dt>Adresse e-mail</dt><dd>{session?.user.email??"—"}</dd></div><div><dt>Devise principale</dt><dd>{session?.user.currency??"MGA"}</dd></div></dl></section><section className="card"><h2 className="section-title">Affichage</h2><label className="auth-field">Thème<select value={theme} onChange={e=>updateTheme(e.target.value)}><option value="light">Clair</option><option value="dark">Sombre</option></select></label><p className="page-note">Le thème est mémorisé sur cet appareil.</p></section><section className="card"><h2 className="section-title">Mode démonstration</h2><p>Toutes les valeurs sont synthétiques. Wealth-e ne se connecte pas à vos comptes bancaires réels.</p></section></div></div>;
}
