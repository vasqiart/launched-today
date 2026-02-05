/**
 * Translate text to Japanese via DeepL API.
 * Returns null if DEEPL_AUTH_KEY is not set or translation fails.
 * Text is truncated to avoid API limits (128 KiB request body).
 */

const MAX_TEXT_LENGTH = 4000;

export async function translateToJa(text: string | null | undefined): Promise<string | null> {
  const key = process.env.DEEPL_AUTH_KEY;
  if (!key?.trim()) return null;

  const trimmed = (text ?? "").trim();
  if (!trimmed) return null;

  const toTranslate = trimmed.length > MAX_TEXT_LENGTH
    ? trimmed.slice(0, MAX_TEXT_LENGTH)
    : trimmed;

  try {
    const res = await fetch("https://api-free.deepl.com/v2/translate", {
      method: "POST",
      headers: {
        Authorization: `DeepL-Auth-Key ${key.trim()}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: [toTranslate],
        target_lang: "JA",
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("[translate] DeepL error:", res.status, err);
      return null;
    }

    const json = (await res.json()) as {
      translations?: Array<{ detected_source_language?: string; text?: string }>;
    };
    const translated = json.translations?.[0]?.text;
    return translated ?? null;
  } catch (e) {
    console.error("[translate]", e);
    return null;
  }
}
