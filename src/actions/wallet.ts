'use server';

import { cookies } from 'next/headers';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export async function createOrderAction(amount: number, isOfferApplied: boolean) {
  const token = (await cookies()).get('token')?.value;
  if (!token) return { success: false, message: 'Unauthorized' };

  try {
    const res = await fetch(`${API_URL}/wallet/create-order`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ amount, isOfferApplied }),
    });
    return await res.json();
  } catch (error: any) {
    return { success: false, message: error.message || 'Failed to create order' };
  }
}

export async function verifyPaymentAction(data: any) {
  const token = (await cookies()).get('token')?.value;
  if (!token) return { success: false, message: 'Unauthorized' };

  try {
    const res = await fetch(`${API_URL}/wallet/verify-payment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (error: any) {
    return { success: false, message: error.message || 'Verification failed' };
  }
}
