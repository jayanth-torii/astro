import { genkit } from 'genkit';
import openAI, { gpt4oMini } from 'genkitx-openai';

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
