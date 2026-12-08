import { tool } from "langchain";
import { z } from "zod";
import { products } from "./data.js";

const normalize = value => value.trim().toLowerCase();
const find = name => products.find(p => normalize(p.name) === normalize(name));
const byName = z.object({ productName: z.string().trim().min(1) });
const filterSchema = z.object({
  category: z.string().trim().min(1), maxPrice: z.number().nonnegative().optional(),
  minRamGB: z.number().nonnegative().optional().describe("Minimum RAM in GB. Omit or use zero for no RAM constraint."),
  selectedProductNames: z.array(z.string().trim().min(1)).optional().describe("For a bundle, names of items already selected, one entry per unit. maxPrice then means the total bundle limit.")
});

export const tools = [
  tool(({ productName }) => {
    const product = find(productName);
    console.log("[tool] search_product", product?.name ?? "(unknown product)");
    return product ?? { found: false };
  }, { name: "search_product", description: "Look up one named product in the fictional store catalogue.", schema: byName }),
  tool(({ category, maxPrice, minRamGB, selectedProductNames = [] }) => {
    const selected = selectedProductNames.map(find);
    const group = products.find(p => p.category === normalize(category))?.category;
    console.log("[tool] filter_products", { category: group ?? "(unknown)", maxPrice, minRamGB });
    if (selected.some(item => !item)) return { error: "Unknown bundle item." };
    const subtotal = selected.reduce((sum, p) => sum + p.price, 0);
    const matches = products.filter(p => p.category === group &&
      (maxPrice === undefined || subtotal + p.price <= maxPrice) &&
      (!minRamGB || Number.parseInt(p.ram, 10) >= minRamGB));
    return matches.map(p => {
      if (!selected.length) return p;
      const bundle = [...selected, p];
      const available = bundle.every(item => bundle.filter(other => other.id === item.id).length <= item.stock);
      return { ...p, combinedPrice: subtotal + p.price, bundleAvailable: available };
    });
  }, { name: "filter_products", description: "Filter laptops (category laptop) or accessories inclusively by INR budget and minimum RAM. Returns stock. Pass selectedProductNames for combined prices.", schema: filterSchema }),
  tool(({ productName }) => {
    const p = find(productName);
    console.log("[tool] check_stock", p?.name ?? "(unknown product)");
    return p ? { name: p.name, stock: p.stock, available: p.stock > 0 } : { found: false };
  }, { name: "check_stock", description: "Check current fictional store stock for one named product.", schema: byName })
];
