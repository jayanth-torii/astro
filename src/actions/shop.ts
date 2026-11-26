'use server';

import { cookies } from 'next/headers';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export async function createShopOrderAction(amount: number) {
  const token = (await cookies()).get('token')?.value;
  console.log('[Shop Action] createShopOrderAction called, amount:', amount);
  if (!token) {
      console.error('[Shop Action] No token found in cookies');
      return { success: false, message: 'Unauthorized' };
  }

  try {
    console.log('[Shop Action] Fetching from API:', `${API_URL}/shop/create-order`);
    const res = await fetch(`${API_URL}/shop/create-order`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ amount }),
    });
    
    const data = await res.json();
    console.log('[Shop Action] create-order response from backend:', data);
    return data;
  } catch (error: any) {
    console.error('[Shop Action] Fetch error:', error);
    return { success: false, message: error.message || 'Failed to create shop order' };
  }
}

export async function verifyShopPaymentAction(data: any) {
  const token = (await cookies()).get('token')?.value;
  if (!token) return { success: false, message: 'Unauthorized' };

  try {
    const res = await fetch(`${API_URL}/shop/verify-payment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (error: any) {
    return { success: false, message: error.message || 'Shop verification failed' };
  }
}
