import { tool } from "langchain";
import { z } from "zod";
import { universityInformation } from "./data.js";

export const lookup = tool(({ topic }) => {
  const normalized = topic.trim().toLowerCase();
  const row = universityInformation.find(item => item.topic === normalized);
  console.log("[tool] get_university_information", row?.topic ?? "(unknown topic)");
  return row?.information ?? "No information is available for this topic.";
}, {
  name: "get_university_information",
  description: "Look up one university topic: attendance, examination, fees, library, assignments or scholarship. For an unknown topic query it as given.",
  schema: z.object({ topic: z.string().trim().min(1).describe("One topic in singular or canonical form") })
});
export const tools = [lookup];
