import { Link } from "react-router-dom";

type ComingSoonPageProps = { title: string; message?: string };

export function ComingSoonPage({ title, message = "Cet écran sera développé dans un prochain lot." }: ComingSoonPageProps) {
  return (
    <section className="page-placeholder">
      <h1>{title}</h1>
      <p>{message}</p>
      <Link className="button" to="/dashboard">Retour au tableau de bord</Link>
    </section>
  );
}
