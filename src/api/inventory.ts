import { useAuthStore } from '../stores/auth.store';

export interface InventoryItem {
  id: string;
  ownerId: string;
  type: string;
  rarity: string;
  quantity: number;
}

export async function fetchInventory(): Promise<InventoryItem[]> {
  const auth = useAuthStore();

  if (!auth.token) {
    throw new Error('Not authenticated');
  }

  const res = await fetch('http://localhost:3000/inventory', {
    headers: {
      Authorization: `Bearer ${auth.token}`
    }
  });

  if (!res.ok) {
    throw new Error('Failed to fetch inventory');
  }

  return res.json();
}