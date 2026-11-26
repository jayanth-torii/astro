'use server';

import { cookies } from 'next/headers';

import { z } from 'zod';

// --- Schemas ---
const namesSchema = z.object({
  name1: z.string().min(1, 'First name is required.'),
  name2: z.string().min(1, 'Second name is required.'),
});

export type FriendshipFormState = {
  message: string;
  score?: number;
  names?: { name1: string, name2: string };
  issues?: string[];
};

// --- Friendship Score ---
const calculateFriendshipScore = (name1: string, name2: string): number => {
    const combined = (name1 + 'friends' + name2).toLowerCase();
    let score = 0;
    for (let i = 0; i < combined.length; i++) {
        score = (score + combined.charCodeAt(i) * (i + 1)) % 101;
    }
     if(score < 50) {
        score = score + 40;
    }
     if (score > 100) {
        score = 100 - (score % 10);
    }
    return score;
}

export async function friendshipScoreAction(
  prevState: FriendshipFormState,
  data: FormData
): Promise<FriendshipFormState> {
  const formData = Object.fromEntries(data);
  const parsed = namesSchema.safeParse(formData);

  if (!parsed.success) {
    const issues = parsed.error.issues.map((issue) => issue.message);
    
    const finalResponse = { message: 'Invalid form data', issues };
  }

  try {
    const { name1, name2 } = parsed.data;
    const score = calculateFriendshipScore(name1, name2);
    return { message: 'Score calculated successfully.', score, names: { name1, name2 } };
    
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
            toolName: 'friendship-score',
            prompt: 'friendship-score calculation',
            response: JSON.stringify(finalResponse),
          }),
        });
      }
    } catch (err) {
      console.error('Failed to log AI interaction:', err);
    }

    return finalResponse;
  } catch (error) {
    console.error(error);
    return { message: 'An unexpected error occurred.' };
  }
}
