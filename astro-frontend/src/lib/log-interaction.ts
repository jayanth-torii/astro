import { cookies } from 'next/headers';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

/**
 * Persists a tool result to the backend so it shows up in the user's history.
 * Never throws: logging must not break the tool response.
 */
export async function logToolInteraction(
  toolName: string,
  prompt: string,
  response: unknown
) {
  try {
    const token = (await cookies()).get('token')?.value;
    if (!token) return;

    await fetch(`${API_URL}/ai`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        toolName,
        prompt,
        response: JSON.stringify(response),
      }),
      cache: 'no-store',
    });
  } catch (error) {
    console.error('Failed to log AI interaction:', error);
  }
}
