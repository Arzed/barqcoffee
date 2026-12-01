import { atom, computed } from 'nanostores';
import type { MenuAddon, MenuItem, PairingCombo } from '../data/menu';
import { MENU_ITEMS } from '../data/menu';

export interface CartEntry {
  key: string;
  itemId: string;
  name: string;
  basePrice: number;
  variant?: string;
  addons: MenuAddon[];
  unitPrice: number;
  qty: number;
}

export const cartItems = atom<CartEntry[]>([]);
export const isDrawerOpen = atom<boolean>(false);
export const activeVariantItem = atom<MenuItem | null>(null);

export const cartCount = computed(cartItems, (items) =>
  items.reduce((sum, entry) => sum + entry.qty, 0)
);

export const cartTotal = computed(cartItems, (items) =>
  items.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0)
);

function buildCartKey(itemId: string, variant?: string, addons: MenuAddon[] = []): string {
  const addonPart = addons
    .map((a) => a.id)
    .sort()
    .join(',');
  return `${itemId}::${variant ?? ''}::${addonPart}`;
}

export function addItemToCart(
  item: MenuItem,
  variant?: string,
  addons: MenuAddon[] = []
): void {
  const key = buildCartKey(item.id, variant, addons);
  const addonTotal = addons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = item.price + addonTotal;
  const current = cartItems.get();
  const existingIndex = current.findIndex((entry) => entry.key === key);

  if (existingIndex >= 0) {
    const next = [...current];
    next[existingIndex] = {
      ...next[existingIndex],
      qty: next[existingIndex].qty + 1,
    };
    cartItems.set(next);
  } else {
    cartItems.set([
      ...current,
      {
        key,
        itemId: item.id,
        name: item.name,
        basePrice: item.price,
        variant,
        addons,
        unitPrice,
        qty: 1,
      },
    ]);
  }
}

export function addComboToCart(combo: PairingCombo): void {
  for (const part of combo.items) {
    const found = MENU_ITEMS.find((m) => m.id === part.itemId);
    if (found) {
      addItemToCart(found, part.variant, []);
    }
  }
  isDrawerOpen.set(true);
}

export function updateQty(key: string, delta: number): void {
  const current = cartItems.get();
  const next = current
    .map((entry) =>
      entry.key === key ? { ...entry, qty: entry.qty + delta } : entry
    )
    .filter((entry) => entry.qty > 0);
  cartItems.set(next);
}

export function removeFromCart(key: string): void {
  cartItems.set(cartItems.get().filter((entry) => entry.key !== key));
}

export function clearCart(): void {
  cartItems.set([]);
}

export function openVariantModal(item: MenuItem): void {
  activeVariantItem.set(item);
}

export function closeVariantModal(): void {
  activeVariantItem.set(null);
}

export function openOrderDrawer(): void {
  isDrawerOpen.set(true);
}

export function closeOrderDrawer(): void {
  isDrawerOpen.set(false);
}
