'use server';

import { cookies } from 'next/headers';

import {
  analyzeFace,
  type FaceReadingInput,
  type FaceReadingOutput,
} from '@/ai/flows/face-reading-flow';
import { AI_DECLINED_PHOTO } from '@/ai/image-reading';
import { z } from 'zod';

const formSchema = z.object({
  imageDataUri: z.string().min(1, 'An image is required.'),
});

export type FormState = {
  message: string;
  result?: FaceReadingOutput;
  issues?: string[];
};

export async function faceReadingAction(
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

  try {
    const input: FaceReadingInput = {
      photoDataUri: parsed.data.imageDataUri,
    };
    const result = await analyzeFace(input);

    if (result) {
      // Save AI interaction to backend
      try {
        const token = (await cookies()).get('token')?.value;
        if (token) {
          const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
          const res = await fetch(`${API_URL}/ai`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              toolName: 'face-reading',
              prompt: 'Analysis request',
              response: typeof result === 'string' ? result : JSON.stringify(result),
            }),
          });
          if (!res.ok) {
            const errBody = await res.text();
            console.error('Backend rejected AI log:', res.status, errBody);
          } else {
            console.log('Successfully logged face-reading to DB');
          }
        }
      } catch (err) {
        console.error('Failed to log AI interaction:', err);
      }

      return {
        message: 'Face analysis complete.',
        result,
      };
    } else {
      return { message: 'Failed to analyze face. Please try again.' };
    }
  } catch (error: any) {
    console.error('[face-reading] AI call failed:', error?.message || error);
    const detail = String(error?.message || error);

    if (detail === AI_DECLINED_PHOTO) {
      return { message: AI_DECLINED_PHOTO };
    }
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

    return {
      message: 'An unexpected error occurred. Please try again later.',
    };
  }
}
