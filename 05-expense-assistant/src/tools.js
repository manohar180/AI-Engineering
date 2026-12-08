import { tool } from "langchain";
import { z } from "zod";
import { expenses, monthlyBudget } from "./data.js";

export function breakdown(rows = expenses) {
  const totals = {};
  for (const { category, amount } of rows) totals[category] = (totals[category] ?? 0) + amount;
  return totals;
}
export function total(rows = expenses) {
  return rows.reduce((sum, expense) => sum + expense.amount, 0);
}
export function budgetStatus(proposedAmount, spent = total()) {
  const remaining = monthlyBudget - spent;
  const status = { budget: monthlyBudget, spent, remaining };
  if (proposedAmount !== undefined) {
    status.afterPurchase = Math.round((remaining - proposedAmount) * 100) / 100;
    status.shortfall = Math.max(0, -status.afterPurchase);
  }
  return status;
}

export const tools = [
  tool(() => {
    console.log("[tool] get_total_expenses");
    return { total: total() };
  }, { name: "get_total_expenses", description: "Total spending this month in INR.", schema: z.object({}) }),
  tool(({ category }) => {
    const name = category.trim().toLowerCase();
    const totals = breakdown();
    const found = Object.hasOwn(totals, name);
    console.log("[tool] get_category_expenses", found ? name : "(unknown category)");
    return found ? { category: name, amount: totals[name] } : { found: false };
  }, { name: "get_category_expenses", description: "Spending in one named category in INR.", schema: z.object({ category: z.string().trim().min(1) }) }),
  tool(() => {
    console.log("[tool] get_expense_breakdown");
    return breakdown();
  }, { name: "get_expense_breakdown", description: "INR totals by category for ranking or savings advice.", schema: z.object({}) }),
  tool(({ proposedAmount }) => {
    console.log("[tool] get_budget_status", { proposedAmount });
    return budgetStatus(proposedAmount);
  }, { name: "get_budget_status", description: "Monthly INR budget, spent and remaining. Supply a proposed purchase to compute its impact and shortfall.", schema: z.object({ proposedAmount: z.number().nonnegative().optional() }) })
];
