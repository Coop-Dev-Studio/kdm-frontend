import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { isPromoCode, summarize } from '@/lib/summary';
import type { ColorId, SizeId } from '@/types/catalog';

export interface CartLine {
  lineId: string;
  productId: string;
  slug: string;
  name: string;
  color: ColorId;
  size: SizeId;
  price: number;
  quantity: number;
  image: string;
}

export interface AddLineInput {
  productId: string;
  slug: string;
  name: string;
  color: ColorId;
  size: SizeId;
  price: number;
  quantity: number;
  image: string;
}

interface CartState {
  lines: CartLine[];
  promoApplied: boolean;
  promoError: string | null;
  addLine: (input: AddLineInput) => void;
  setQuantity: (lineId: string, quantity: number) => void;
  removeLine: (lineId: string) => void;
  applyPromo: (code: string) => void;
  count: () => number;
  summary: () => ReturnType<typeof summarize>;
}

export function lineKey(productId: string, color: ColorId, size: SizeId) {
  return `${productId}:${color}:${size}`;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      promoApplied: false,
      promoError: null,
      addLine: (input) => {
        const lineId = lineKey(input.productId, input.color, input.size);
        set((state) => {
          const existing = state.lines.find((line) => line.lineId === lineId);
          if (!existing) {
            return { lines: [...state.lines, { ...input, lineId }] };
          }
          return {
            lines: state.lines.map((line) =>
              line.lineId === lineId
                ? { ...line, quantity: line.quantity + input.quantity }
                : line,
            ),
          };
        });
      },
      setQuantity: (lineId, quantity) => {
        if (quantity < 1) return;
        set((state) => ({
          lines: state.lines.map((line) =>
            line.lineId === lineId ? { ...line, quantity } : line,
          ),
        }));
      },
      removeLine: (lineId) => {
        set((state) => ({
          lines: state.lines.filter((line) => line.lineId !== lineId),
        }));
      },
      applyPromo: (code) => {
        if (isPromoCode(code)) {
          set({ promoApplied: true, promoError: null });
          return;
        }
        set({ promoError: 'Такого промокода нет' });
      },
      count: () => get().lines.reduce((sum, line) => sum + line.quantity, 0),
      summary: () => summarize(get().lines, get().promoApplied),
    }),
    {
      name: 'kdm-cart',
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);
