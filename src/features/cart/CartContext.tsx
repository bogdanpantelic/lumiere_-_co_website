import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartLine, Product } from "../../types/product";
import { getProductById } from "../../data/products";
import {
  SAMPLER_PRICE_GBP,
  SAMPLER_PRODUCT_ID,
  SAMPLER_SCENT_COUNT,
  SAMPLER_NAME,
  SAMPLER_IMAGE,
  SAMPLER_IMAGE_ALT,
} from "../../data/sampler";

interface CartContextValue {
  lines: CartLine[];
  itemCount: number;
  subtotalGbp: number;
  giftMessage: string;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (productId: string) => void;
  addSampler: (scentIds: string[]) => void;
  removeItem: (lineKey: string) => void;
  setGiftMessage: (message: string) => void;
}

export interface ResolvedCartLine {
  line: CartLine;
  lineKey: string;
  product: Product;
  displayName: string;
  unitPriceGbp: number;
  samplerScentNames?: string[];
}

const STORAGE_KEY = "lumiere-cart";
const GIFT_MESSAGE_KEY = "lumiere-gift-message";

const CartContext = createContext<CartContextValue | null>(null);

function loadLines(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CartLine[];
  } catch {
    return [];
  }
}

function loadGiftMessage(): string {
  try {
    return localStorage.getItem(GIFT_MESSAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function persistLines(lines: CartLine[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
}

function getLineKey(line: CartLine): string {
  if (line.productId === SAMPLER_PRODUCT_ID && line.samplerScentIds) {
    return `${line.productId}:${[...line.samplerScentIds].sort().join(",")}`;
  }
  return line.productId;
}

function getLinePrice(line: CartLine): number {
  if (line.productId === SAMPLER_PRODUCT_ID) return SAMPLER_PRICE_GBP;
  const product = getProductById(line.productId);
  return product ? product.priceGbp : 0;
}

function createSamplerProduct(): Product {
  return {
    id: SAMPLER_PRODUCT_ID,
    slug: "scent-sampler",
    name: SAMPLER_NAME,
    tagline: "Your choice of three votive scents",
    priceGbp: SAMPLER_PRICE_GBP,
    image: SAMPLER_IMAGE,
    imageAlt: SAMPLER_IMAGE_ALT,
    scentNotes: { top: [], heart: [], base: [] },
  };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(loadLines);
  const [giftMessage, setGiftMessageState] = useState(loadGiftMessage);
  const [isOpen, setIsOpen] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const setGiftMessage = useCallback((message: string) => {
    setGiftMessageState(message);
    localStorage.setItem(GIFT_MESSAGE_KEY, message);
  }, []);

  const addItem = useCallback((productId: string) => {
    if (!getProductById(productId)) return;
    setLines((prev) => {
      const existing = prev.find(
        (l) => l.productId === productId && !l.samplerScentIds,
      );
      const next = existing
        ? prev.map((l) =>
            l.productId === productId && !l.samplerScentIds
              ? { ...l, quantity: l.quantity + 1 }
              : l,
          )
        : [...prev, { productId, quantity: 1 }];
      persistLines(next);
      return next;
    });
    setIsOpen(true);
  }, []);

  const addSampler = useCallback((scentIds: string[]) => {
    if (scentIds.length !== SAMPLER_SCENT_COUNT) return;
    const valid = scentIds.every((id) => getProductById(id));
    if (!valid) return;

    const sortedIds = [...scentIds].sort();
    setLines((prev) => {
      const existing = prev.find(
        (l) =>
          l.productId === SAMPLER_PRODUCT_ID &&
          l.samplerScentIds &&
          [...l.samplerScentIds].sort().join(",") === sortedIds.join(","),
      );
      const next = existing
        ? prev.map((l) =>
            getLineKey(l) === getLineKey(existing)
              ? { ...l, quantity: l.quantity + 1 }
              : l,
          )
        : [
            ...prev,
            {
              productId: SAMPLER_PRODUCT_ID,
              quantity: 1,
              samplerScentIds: scentIds,
            },
          ];
      persistLines(next);
      return next;
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((lineKey: string) => {
    setLines((prev) => {
      const next = prev.filter((l) => getLineKey(l) !== lineKey);
      persistLines(next);
      return next;
    });
  }, []);

  const itemCount = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity, 0),
    [lines],
  );

  const subtotalGbp = useMemo(
    () =>
      lines.reduce((sum, line) => sum + getLinePrice(line) * line.quantity, 0),
    [lines],
  );

  const value = useMemo(
    () => ({
      lines,
      itemCount,
      subtotalGbp,
      giftMessage,
      isOpen,
      openCart,
      closeCart,
      addItem,
      addSampler,
      removeItem,
      setGiftMessage,
    }),
    [
      lines,
      itemCount,
      subtotalGbp,
      giftMessage,
      isOpen,
      openCart,
      closeCart,
      addItem,
      addSampler,
      removeItem,
      setGiftMessage,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function resolveCartLine(line: CartLine): ResolvedCartLine | null {
  if (line.productId === SAMPLER_PRODUCT_ID) {
    if (!line.samplerScentIds || line.samplerScentIds.length === 0) return null;
    const samplerScentNames = line.samplerScentIds
      .map((id) => getProductById(id)?.name)
      .filter((name): name is string => Boolean(name));
    if (samplerScentNames.length !== line.samplerScentIds.length) return null;
    return {
      line,
      lineKey: getLineKey(line),
      product: createSamplerProduct(),
      displayName: SAMPLER_NAME,
      unitPriceGbp: SAMPLER_PRICE_GBP,
      samplerScentNames,
    };
  }

  const product = getProductById(line.productId);
  if (!product) return null;
  return {
    line,
    lineKey: getLineKey(line),
    product,
    displayName: product.name,
    unitPriceGbp: product.priceGbp,
  };
}
