import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartLine } from "../../types/product";
import { products } from "../../data/products";

interface CartContextValue {
  lines: CartLine[];
  itemCount: number;
  subtotalGbp: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "lumiere-cart";

function loadLines(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CartLine[];
  } catch {
    return [];
  }
}

function getProduct(productId: string) {
  return products.find((p) => p.id === productId);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(loadLines);
  const [isOpen, setIsOpen] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((productId: string) => {
    if (!products.some((p) => p.id === productId)) return;
    setLines((prev) => {
      const existing = prev.find((l) => l.productId === productId);
      const next = existing
        ? prev.map((l) =>
            l.productId === productId
              ? { ...l, quantity: l.quantity + 1 }
              : l,
          )
        : [...prev, { productId, quantity: 1 }];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setLines((prev) => {
      const next = prev.filter((l) => l.productId !== productId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const itemCount = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity, 0),
    [lines],
  );

  const subtotalGbp = useMemo(
    () =>
      lines.reduce((sum, line) => {
        const product = getProduct(line.productId);
        return sum + (product ? product.priceGbp * line.quantity : 0);
      }, 0),
    [lines],
  );

  const value = useMemo(
    () => ({
      lines,
      itemCount,
      subtotalGbp,
      isOpen,
      openCart,
      closeCart,
      addItem,
      removeItem,
    }),
    [
      lines,
      itemCount,
      subtotalGbp,
      isOpen,
      openCart,
      closeCart,
      addItem,
      removeItem,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function resolveCartLine(line: CartLine) {
  const product = getProduct(line.productId);
  if (!product) return null;
  return { line, product };
}
