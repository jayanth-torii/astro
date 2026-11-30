'use server';

import { cookies } from 'next/headers';

import {
  analyzePastLife,
  type PastLifeAnalysisInput,
  type PastLifeAnalysisOutput,
} from '@/ai/flows/past-life-analysis-flow';
import { z } from 'zod';

const formSchema = z.object({
  birthDate: z.string().min(1, 'Birth date is required.'),
  birthTime: z.string().min(1, 'Birth time is required.'),
  birthLocation: z.string().min(1, 'Birth location is required.'),
});

export type FormState = {
  message: string;
  result?: PastLifeAnalysisOutput;
  issues?: string[];
};

export async function pastLifeAnalysisAction(
  prevState: FormState,
  data: FormData
): Promise<FormState> {
  const formData = Object.fromEntries(data);
  const parsed = formSchema.safeParse(formData);

  if (!parsed.success) {
    const issues = parsed.error.issues.map((issue) => issue.message);
    return {
      message: 'Invalid form data',
      issues,
    };
  }

  if (!process.env.OPENAI_API_KEY) {
    console.error('[past-life-analysis] OPENAI_API_KEY is not set in this environment.');
    return {
      message:
        'AI is not configured on this deployment. Set OPENAI_API_KEY in the environment and redeploy.',
    };
  }

  try {
    const input: PastLifeAnalysisInput = parsed.data;
    const result = await analyzePastLife(input);

    if (result) {
      // Save AI interaction to backend
      try {
        const token = (await cookies()).get('token')?.value;
        if (token) {
          const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
          await fetch(`${API_URL}/ai`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              toolName: 'past-life-analysis',
              prompt: 'Analysis request',
              response: typeof result === 'string' ? result : JSON.stringify(result),
            }),
          });
        }
      } catch (err) {
        console.error('Failed to log AI interaction:', err);
      }

      return {
        message: 'Past life analysis complete.',
        result,
      };
    } else {
      return { message: 'Failed to analyze past life. Please try again.' };
    }
  } catch (error: any) {
    console.error('[past-life-analysis] AI call failed:', error?.message || error);

    // Surface the common, actionable failures instead of a blanket message.
    const detail = String(error?.message || error);
    if (/401|incorrect api key|invalid api key|unauthorized/i.test(detail)) {
      return {
        message:
          'The AI provider rejected the configured key. Check that OPENAI_API_KEY is valid for this deployment.',
      };
    }
    if (/429|quota|billing|insufficient/i.test(detail)) {
      return {
        message:
          'The AI provider rejected the request for quota or billing reasons. Check the OpenAI account limits.',
      };
    }

    // TODO(deploy-debug): revert to the friendly message once the cause is known.
    return {
      message: `Debug: ${detail}`,
    };
  }
}
