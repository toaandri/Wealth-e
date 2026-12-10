import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { MoneyValue } from "../components/money-value";
import { LoadingSkeleton } from "../components/loading-skeleton";
import { EmptyState } from "../components/empty-state";
import { ErrorState } from "../components/error-state";
import { createTransaction, getTransactions } from "../features/transactions/transactions.api";
import type { Transaction, TransactionKind } from "../features/transactions/transactions.types";
import { getAuthSession } from "../lib/auth-session";

type Filter = "all" | TransactionKind;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "Tout" },
  { value: "income", label: "Revenus" },
  { value: "expense", label: "Dépenses" },
  { value: "transfer", label: "Transferts" },
];

const KIND_DISPLAY: Record<TransactionKind, { sign: string; label: string; className: string }> = {
  income: { sign: "+", label: "Revenu", className: "tx-amount--income" },
  expense: { sign: "−", label: "Dépense", className: "tx-amount--expense" },
  transfer: { sign: "⇄", label: "Transfert interne", className: "tx-amount--transfer" },
};

const dateFormatter = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeZone: "UTC" });

export function TransactionsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const [refreshKey, setRefreshKey] = useState(0);
  const [data, setData] = useState<Awaited<ReturnType<typeof getTransactions>> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [accountId, setAccountId] = useState("");
  const [kind, setKind] = useState<"INCOME" | "EXPENSE">("EXPENSE");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [transactionDate, setTransactionDate] = useState(new Date().toISOString().slice(0, 10));
  const [createError, setCreateError] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const session = getAuthSession();
  const userId = session?.user.id;
  const currency = session?.user.currency ?? "MGA";

  const demoState = import.meta.env.DEV ? searchParams.get("state") : null;

  useEffect(() => {
    if (!userId) {
      setIsLoading(false);
      setError("Reconnectez-vous pour consulter vos transactions.");
      return;
    }

    let active = true;
    setIsLoading(true);
    setError("");
    getTransactions(currency)
      .then((response) => { if (active) setData(response); })
      .catch((requestError: unknown) => {
        if (active) setError(requestError instanceof Error ? requestError.message : "Le chargement des transactions a échoué.");
      })
      .finally(() => { if (active) setIsLoading(false); });
    return () => { active = false; };
  }, [userId, currency, refreshKey]);

  async function handleCreateTransaction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!accountId) {
      setCreateError("Créez d’abord un compte pour enregistrer une transaction.");
      return;
    }

    setCreateError("");
    setIsCreating(true);
    try {
      await createTransaction({
        accountId: Number(accountId),
        amount: Number(amount),
        type: kind,
        category: category.trim(),
        description: description.trim(),
        transactionDate,
      });
      setShowCreateForm(false);
      setDescription("");
      setCategory("");
      setAmount("");
      setRefreshKey((key) => key + 1);
    } catch (requestError) {
      setCreateError(requestError instanceof Error ? requestError.message : "La création de la transaction a échoué.");
    } finally {
      setIsCreating(false);
    }
  }

  const transactions = demoState === "empty"
    ? []
    : [...(data?.transactions ?? [])].sort((left, right) => right.date.localeCompare(left.date));
  const accountLabel = (transaction: Transaction) => {
    const source = data?.accountNames[transaction.accountId] ?? "Compte inconnu";
    if (transaction.kind === "transfer" && transaction.toAccountId) {
      const destination = data?.accountNames[transaction.toAccountId] ?? "Compte inconnu";
      return `${source} → ${destination}`;
    }
    return source;
  };
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase("fr-FR");
  const visibleTransactions = transactions
    .filter((tx) => filter === "all" || tx.kind === filter)
    .filter((tx) => {
      if (!normalizedQuery) return true;
      return [
        tx.description,
        tx.category,
        accountLabel(tx),
      ].some((value) => value?.toLocaleLowerCase("fr-FR").includes(normalizedQuery));
    });

  function renderList() {
    if (visibleTransactions.length === 0) {
      return <EmptyState
        title={searchQuery.trim() ? "Aucune opération trouvée" : "Aucune opération de ce type sur la période"}
        message={searchQuery.trim() ? "Modifiez votre recherche ou effacez-la pour afficher toutes les opérations." : undefined}
      />;
    }

    return (
      <ul className="item-list">
        {visibleTransactions.map((tx) => {
          const display = KIND_DISPLAY[tx.kind];
          return (
            <li key={tx.id} className="card item-card">
              <div className="item-card__main">
                <p className="item-card__title">
                  {tx.description}
                  {tx.status === "pending" ? <span className="status-badge">En attente</span> : null}
                </p>
                <p className="item-card__meta">
                  <time dateTime={tx.date}>{dateFormatter.format(new Date(tx.date))}</time>
                  {" · "}
                  {display.label} · {tx.category ?? "—"}
                </p>
                <p className="item-card__meta">{accountLabel(tx)}</p>
              </div>
              <div className="item-card__side">
                <p className={`tx-amount ${display.className}`}>
                  <span aria-hidden="true">{display.sign} </span>
                  <MoneyValue amount={tx.amount} currency={tx.currency} />
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    );
  }

  function renderContent() {
    if (isLoading || demoState === "loading") {
      return <div className="card"><LoadingSkeleton lines={6} label="Chargement des transactions…" /></div>;
    }

    if (demoState === "error" || error) {
      return (
        <ErrorState
          title="Impossible de charger vos transactions"
          message={demoState === "error" ? undefined : error}
          onRetry={() => {
            if (demoState === "error") setSearchParams({});
            setRefreshKey((key) => key + 1);
          }}
        />
      );
    }

    if (!data || transactions.length === 0) {
      return <EmptyState title="Aucune transaction pour l'instant" message="Les opérations enregistrées dans votre espace apparaîtront ici." />;
    }

    return (
      <>
        <section className="summary-grid" aria-label={`Totaux de ${data.summary.periodLabel}`}>
          <article className="card summary-card">
            <p className="summary-card__label">Revenus</p>
            <MoneyValue amount={data.summary.totalIncome} currency={currency} className="summary-card__value" />
          </article>
          <article className="card summary-card">
            <p className="summary-card__label">Dépenses</p>
            <MoneyValue amount={data.summary.totalExpenses} currency={currency} className="summary-card__value" />
          </article>
          <article className="card summary-card">
            <p className="summary-card__label">Solde net</p>
            <MoneyValue amount={data.summary.netCashFlow} currency={currency} className="summary-card__value" />
          </article>
        </section>

        <p className="page-note">Les transferts internes et les opérations en attente ne sont pas comptés dans les totaux.</p>
        <section aria-labelledby="tx-list-title">
          <h2 id="tx-list-title" className="section-title">Opérations</h2>
          <div className="list-toolbar">
            <label className="search-field">
              <span className="visually-hidden">Rechercher une transaction</span>
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Rechercher une opération..."
              />
            </label>
            {searchQuery ? (
              <button className="text-button list-toolbar__clear" type="button" onClick={() => setSearchQuery("")}>
                Effacer
              </button>
            ) : null}
          </div>
          <div className="filter-group" role="group" aria-label="Filtrer par type d'opération">
            {FILTERS.map((item) => (
              <button
                key={item.value}
                type="button"
                className={filter === item.value ? "filter-button is-selected" : "filter-button"}
                aria-pressed={filter === item.value}
                onClick={() => setFilter(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>
          {renderList()}
        </section>
      </>
    );
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="page-breadcrumb">Patrimoine / Transactions</p>
          <h1>Transactions</h1>
          <p className="page-subtitle">{data?.summary.periodLabel ?? "Transactions du compte"}</p>
        </div>
        <button className="button" type="button" disabled={!data || Object.keys(data.accountNames).length === 0} onClick={() => setShowCreateForm((open) => !open)}>
          {showCreateForm ? "Annuler" : "Nouvelle transaction"}
        </button>
      </header>
      {showCreateForm && data ? (
        <form className="card form-grid" onSubmit={handleCreateTransaction}>
          <label className="auth-field">Compte<select required value={accountId} onChange={(event) => setAccountId(event.target.value)}><option value="">Choisir un compte</option>{Object.entries(data.accountNames).map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></label>
          <label className="auth-field">Type<select value={kind} onChange={(event) => setKind(event.target.value as "INCOME" | "EXPENSE")}><option value="EXPENSE">Dépense</option><option value="INCOME">Revenu</option></select></label>
          <label className="auth-field">Libellé<input required maxLength={255} value={description} onChange={(event) => setDescription(event.target.value)} /></label>
          <label className="auth-field">Catégorie<input required value={category} onChange={(event) => setCategory(event.target.value)} /></label>
          <label className="auth-field">Montant ({currency})<input required type="number" min="0.01" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} /></label>
          <label className="auth-field">Date<input required type="date" value={transactionDate} onChange={(event) => setTransactionDate(event.target.value)} /></label>
          {createError ? <p className="auth-form-error" role="alert">{createError}</p> : null}
          <button className="button" type="submit" disabled={isCreating}>{isCreating ? "Enregistrement…" : "Enregistrer"}</button>
        </form>
      ) : null}
      {renderContent()}
    </div>
  );
}
