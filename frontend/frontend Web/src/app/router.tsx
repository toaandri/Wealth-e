import { createBrowserRouter } from "react-router-dom";
import { AppShell } from "./app-shell";
import { RequireAuth } from "../features/auth/require-auth";
import { OverviewPage } from "../pages/overview-page";
import { AccountsPage } from "../pages/accounts-page";
import { AccountDetailsPage } from "../pages/account-details-page";
import { ComingSoonPage } from "../pages/coming-soon-page";
import { MorePage } from "../pages/more-page";
import { SettingsPage } from "../pages/settings-page";
import { LoginPage } from "../pages/login-page";
import { RegisterPage } from "../pages/register-page";
import { WelcomePage } from "../pages/welcome-page";
import { TransactionsPage } from "../pages/transactions-page";
import { InvestmentsPage } from "../pages/investments-page";
import { PropertyPage } from "../pages/property-page";
import { LiabilitiesPage } from "../pages/liabilities-page";
import { BudgetPage } from "../pages/budget-page";
import { AnalyticsPage } from "../pages/analytics-page";
import { ReportsPage } from "../pages/reports-page";
import { ScenariosPage } from "../pages/scenarios-page";
import { ConnectionsPage } from "../pages/connections-page";

const ROUTES = [
  { path: "dashboard", element: <OverviewPage /> },
  { path: "accounts", element: <AccountsPage /> },
  { path: "accounts/:id", element: <AccountDetailsPage /> },
  { path: "transactions", element: <TransactionsPage /> },
  { path: "budget", element: <BudgetPage /> },
  { path: "investments", element: <InvestmentsPage /> },
  { path: "property", element: <PropertyPage /> },
  { path: "liabilities", element: <LiabilitiesPage /> },
  { path: "analytics", element: <AnalyticsPage /> },
  { path: "reports", element: <ReportsPage /> },
  { path: "scenarios", element: <ScenariosPage /> },
  { path: "connections", element: <ConnectionsPage /> },
  { path: "settings", element: <SettingsPage /> },
];

export const router = createBrowserRouter([
  { path: "/", element: <WelcomePage /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  {
    element: <RequireAuth><AppShell /></RequireAuth>,
    children: [
      ...ROUTES,
      { path: "more", element: <MorePage /> },
      { path: "*", element: <ComingSoonPage title="Page introuvable (404)" message="Cette adresse ne correspond à aucune page Wealth-e." /> },
    ],
  },
]);
