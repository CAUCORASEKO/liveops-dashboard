import { useAuthStore } from '../stores/auth.store';

export interface EconomyBalance {
  ownerId: string;
  gold: number;
  gems: number;
}

export interface GrantPayload {
  currency: 'gold' | 'gems';
  amount: number;
  reason: string;
}

export async function fetchBalance(): Promise<EconomyBalance> {
  const auth = useAuthStore();

  if (!auth.token) {
    throw new Error('Not authenticated');
  }

  const res = await fetch('http://localhost:3000/economy/balance', {
    headers: {
      Authorization: `Bearer ${auth.token}`
    }
  });

  if (!res.ok) {
    throw new Error('Failed to fetch balance');
  }

  return res.json();
}

export async function grantCurrency(payload: GrantPayload) {
  const auth = useAuthStore();

  if (!auth.token) {
    throw new Error('Not authenticated');
  }

  const res = await fetch('http://localhost:3000/economy/grant', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${auth.token}`
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    throw new Error('Failed to grant currency');
  }

  return res.json();
}