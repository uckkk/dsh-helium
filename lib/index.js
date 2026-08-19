import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "氦元素";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "element_info",
    description: "返回元素 Helium（氦，He）的原子序数、原子量与类别。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Helium（氦）", symbol: "He", atomic_number: 2, atomic_mass: 4.003, category: "稀有气体" } }))(args),
  }));
}

export { apply, inject, name };
