import { genkit } from 'genkit';
import openAI, { gpt4o, gpt4oMini } from 'genkitx-openai';

/**
 * All AI flows in this app go through OpenAI models.
 * The genkitx-openai plugin reads the API key from the OPENAI_API_KEY environment variable (see .env).
 */
export const ai = genkit({
  plugins: [openAI({ apiKey: process.env.OPENAI_API_KEY })],
  model: gpt4oMini.withConfig({
    maxOutputTokens: 8000,
  }),
});

/**
 * Image flows need the larger model: gpt-4o-mini returns no parseable output
 * when a photo is combined with a nested structured-output schema.
 */
export const visionModel = gpt4o.withConfig({
  maxOutputTokens: 8000,
});
