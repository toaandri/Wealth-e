import type { Account, Transaction } from "../model";

const API_BASE_URL = (process.env.EXPO_PUBLIC_API_BASE_URL ?? "http://localhost:8080").replace(/\/$/, "");

export type AuthUser = {
	id: number;
	email: string;
	fullName: string;
	currency: string;
};

export type AuthSession = {
	token: string;
	user: AuthUser;
};

type BackendAccount = {
	id: number;
	name: string;
	type: "CASH" | "BANK" | "MOBILE_MONEY" | "SAVINGS" | "INVESTMENT" | "OTHER";
	balance: number | null;
	currency: string;
	userId: number;
};

type BackendTransaction = {
	id: number;
	accountId: number;
	amount: number;
	type: "INCOME" | "EXPENSE";
	category: string;
	description: string | null;
	transactionDate: string;
};

type BackendInvestment = {
	id: number;
	name: string;
	type: "STOCK" | "BOND" | "CRYPTO" | "FUND" | "REAL_ESTATE" | "OTHER";
	investedAmount: number;
	currentValue: number;
	gainLossPercent: number;
};

type BackendAsset = {
	id: number;
	name: string;
	type: "REAL_ESTATE" | "VEHICLE" | "PRECIOUS_METAL" | "BUSINESS" | "OTHER";
	value: number;
};

type BackendLiability = {
	id: number;
	name: string;
	type: "LOAN" | "MORTGAGE" | "CREDIT_CARD" | "OTHER";
	remainingBalance: number;
	dueDate: string | null;
};

type BackendBudget = {
	id: number;
	name: string;
	amount: number;
};

type ApiErrorPayload = { message?: string; detail?: string };

async function apiRequest<T>(path: string, token?: string, init: RequestInit = {}): Promise<T> {
	const headers = new Headers(init.headers);
	headers.set("Accept", "application/json");
	if (init.body) headers.set("Content-Type", "application/json");
	if (token) headers.set("Authorization", `Bearer ${token}`);

	let response: Response;
	try {
		response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers });
	} catch {
		throw new Error("Le serveur Wealth-e est injoignable. Vérifiez l’adresse API et que le serveur est démarré.");
	}

	const responseText = await response.text();
	let payload: unknown = null;
	if (responseText) {
		try {
			payload = JSON.parse(responseText) as unknown;
		} catch {
			if (response.ok) throw new Error("Le serveur a renvoyé une réponse invalide.");
		}
	}
	if (!response.ok) {
		const error = payload as ApiErrorPayload | null;
		throw new Error(error?.message || error?.detail || `La requête a échoué (${response.status}).`);
	}
	return payload as T;
}

export function loginUser(email: string, password: string): Promise<AuthSession> {
	return apiRequest<AuthSession>("/api/auth/login", undefined, {
		method: "POST",
		body: JSON.stringify({ email, password }),
	});
}

export function registerUser(input: { fullName: string; email: string; password: string; currency: string }): Promise<AuthUser> {
	return apiRequest<AuthUser>("/api/auth/register", undefined, {
		method: "POST",
		body: JSON.stringify(input),
	});
}

const ACCOUNT_KIND: Record<BackendAccount["type"], string> = {
	CASH: "Espèces",
	BANK: "Courant",
	MOBILE_MONEY: "Mobile money",
	SAVINGS: "Épargne",
	INVESTMENT: "Courtage",
	OTHER: "Autre",
};

export async function getCoreData(token: string): Promise<{
	accounts: Account[];
	transactions: Transaction[];
	positions: { id: string; name: string; value: number; performance: number }[];
	properties: { id: string; name: string; value: number }[];
	loans: { id: string; name: string; balance: number; year: number }[];
	budgets: { id: string; name: string; limit: number }[];
}> {
	const [accounts, transactions, positions, properties, loans, budgets] = await Promise.all([
		apiRequest<BackendAccount[]>(`/api/accounts`, token),
		apiRequest<BackendTransaction[]>(`/api/transactions`, token),
		apiRequest<BackendInvestment[]>(`/api/investments`, token),
		apiRequest<BackendAsset[]>(`/api/assets`, token),
		apiRequest<BackendLiability[]>(`/api/liabilities`, token),
		apiRequest<BackendBudget[]>(`/api/budgets`, token),
	]);

	return {
		accounts: accounts.map((account) => ({
			id: String(account.id),
			name: account.name,
			balance: Number(account.balance ?? 0),
			kind: ACCOUNT_KIND[account.type],
		})),
		transactions: transactions.map((transaction) => ({
			id: String(transaction.id),
			name: transaction.description || transaction.category,
			amount: transaction.type === "INCOME" ? Number(transaction.amount) : -Number(transaction.amount),
			category: transaction.category,
			date: transaction.transactionDate,
			account: String(transaction.accountId),
		})),
		positions: positions.map((position) => ({
			id: String(position.id),
			name: position.name,
			value: Number(position.currentValue),
			performance: Number(position.gainLossPercent),
		})),
		properties: properties.map((asset) => ({
			id: String(asset.id),
			name: asset.name,
			value: Number(asset.value),
		})),
		loans: loans.map((liability) => ({
			id: String(liability.id),
			name: liability.name,
			balance: Number(liability.remainingBalance),
			year: liability.dueDate ? Number(liability.dueDate.slice(0, 4)) : new Date().getFullYear(),
		})),
		budgets: budgets.map((budget) => ({
			id: String(budget.id),
			name: budget.name,
			limit: Number(budget.amount),
		})),
	};
}

const ACCOUNT_TYPE: Record<string, BackendAccount["type"]> = {
	"Courant": "BANK",
	"Épargne": "SAVINGS",
	"Courtage": "INVESTMENT",
	"Espèces": "CASH",
	"Mobile money": "MOBILE_MONEY",
	"Autre": "OTHER",
};

export function createRemoteAccount(input: {
	token: string;
	userId: number;
	name: string;
	kind: string;
	currency: string;
	balance: number;
}): Promise<BackendAccount> {
	return apiRequest<BackendAccount>("/api/accounts", input.token, {
		method: "POST",
		body: JSON.stringify({
			userId: input.userId,
			name: input.name,
			type: ACCOUNT_TYPE[input.kind] ?? "OTHER",
			currency: input.currency,
			balance: input.balance,
		}),
	});
}

export function createRemoteTransaction(input: {
	token: string;
	accountId: number;
	amount: number;
	type: "INCOME" | "EXPENSE";
	category: string;
	description: string;
	transactionDate: string;
}): Promise<BackendTransaction> {
	return apiRequest<BackendTransaction>("/api/transactions", input.token, {
		method: "POST",
		body: JSON.stringify({
			accountId: input.accountId,
			amount: input.amount,
			type: input.type,
			category: input.category,
			description: input.description,
			transactionDate: input.transactionDate,
		}),
	});
}

export function createRemoteBudget(input: {
	token: string;
	userId: number;
	name: string;
	amount: number;
	startDate: string;
	endDate: string;
}): Promise<BackendBudget> {
	return apiRequest<BackendBudget>("/api/budgets", input.token, {
		method: "POST",
		body: JSON.stringify({ userId: input.userId, name: input.name, amount: input.amount, period: "MONTHLY", startDate: input.startDate, endDate: input.endDate }),
	});
}

export function createRemoteInvestment(input: {
	token: string;
	userId: number;
	name: string;
	amount: number;
	type: BackendInvestment["type"];
}): Promise<BackendInvestment> {
	return apiRequest<BackendInvestment>("/api/investments", input.token, {
		method: "POST",
		body: JSON.stringify({ userId: input.userId, name: input.name, type: input.type, investedAmount: input.amount, currentValue: input.amount }),
	});
}

export function createRemoteAsset(input: {
	token: string;
	userId: number;
	name: string;
	value: number;
	type: BackendAsset["type"];
}): Promise<BackendAsset> {
	return apiRequest<BackendAsset>("/api/assets", input.token, {
		method: "POST",
		body: JSON.stringify({ userId: input.userId, name: input.name, value: input.value, type: input.type }),
	});
}

export function createRemoteLiability(input: {
	token: string;
	userId: number;
	name: string;
	amount: number;
	type: BackendLiability["type"];
	year?: number;
}): Promise<BackendLiability> {
	return apiRequest<BackendLiability>("/api/liabilities", input.token, {
		method: "POST",
		body: JSON.stringify({
			userId: input.userId,
			name: input.name,
			type: input.type,
			principalAmount: input.amount,
			remainingBalance: input.amount,
			interestRate: 0,
			dueDate: input.year ? `${input.year}-12-31` : null,
		}),
	});
}
