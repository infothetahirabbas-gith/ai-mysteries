// AI provider abstraction. No credentials are configured yet, so every call
// returns an honest "pending" result instead of a fabricated response.
// When AI_PROVIDER_API_KEY is set in the environment, implement the fetch
// inside callProvider with rate limiting, input validation and usage logging
// as documented in docs/CMS.md and .env.example.
export type AiResult =
  | { status: "pending"; message: string }
  | { status: "ok"; text: string }
  | { status: "error"; message: string };

const MAX_INPUT = 4000;
export function validateAiInput(input: string): string | null {
  if (!input.trim()) return "Input is empty.";
  if (input.length > MAX_INPUT) return `Input exceeds ${MAX_INPUT} characters.`;
  return null;
}

export async function callProvider(_prompt: string): Promise<AiResult> {
  const invalid = validateAiInput(_prompt);
  if (invalid) return { status: "error", message: invalid };
  if (!process.env.AI_PROVIDER_API_KEY) {
    return { status: "pending", message: "AI provider connection pending credentials. Local archive search remains available." };
  }
  return { status: "pending", message: "Provider key present but integration not yet enabled in this build." };
}
