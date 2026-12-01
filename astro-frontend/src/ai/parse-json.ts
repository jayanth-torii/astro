import type { z } from 'genkit';

/**
 * Pulls a JSON object out of a model response. Models sometimes wrap the JSON
 * in markdown fences or add a sentence around it, so the object is located by
 * its braces instead of parsed directly.
 */
export function extractJson(text: string): unknown {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const raw = fenced ? fenced[1] : text;
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');

  if (start === -1 || end === -1 || end < start) {
    throw new Error('The AI response did not contain a JSON object.');
  }

  return JSON.parse(raw.slice(start, end + 1));
}

/**
 * Extracts the JSON from the model response and validates it against the
 * expected schema. Throws when the model answered with something else, so the
 * caller reports a real failure instead of returning an empty result.
 */
export function parseJsonResponse<T>(text: string, schema: z.ZodType<T>): T {
  const parsed = schema.safeParse(extractJson(text));

  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`The AI response did not match the expected format (${issues}).`);
  }

  return parsed.data;
}
