export type CartLine = {
  key: string;
  productId: string;
  slug: string;
  name: string;
  category: "dry-fruits" | "masale";
  origin: string;
  image: string;
  variantId: string;
  variantLabel: string;
  price: number;
  originalPrice?: number;
  qty: number;
};

export type CartItemInput = Omit<CartLine, "key" | "qty"> & { qty?: number };

type PersistedState = {
  cart: CartLine[];
  wishlist: string[];
};

const STORAGE_KEY = "mewa_masaley_store_v1";
const EMPTY_STATE: PersistedState = { cart: [], wishlist: [] };

let currentState: PersistedState = EMPTY_STATE;
let hydrated = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function readFromStorage(): PersistedState {
  if (typeof window === "undefined") return EMPTY_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const cart = Array.isArray(parsed.cart)
      ? parsed.cart.filter(
          (item): item is CartLine =>
            typeof item?.key === "string" &&
            typeof item?.productId === "string" &&
            typeof item?.price === "number" &&
            typeof item?.qty === "number" &&
            item.qty > 0,
        )
      : [];
    const wishlist = Array.isArray(parsed.wishlist)
      ? parsed.wishlist.filter((id): id is string => typeof id === "string")
      : [];
    return { cart, wishlist };
  } catch {
    return EMPTY_STATE;
  }
}

function writeToStorage(next: PersistedState) {
  currentState = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }
  emit();
}

export function ensureStoreHydrated() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  currentState = readFromStorage();
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      currentState = readFromStorage();
      emit();
    }
  });
  emit();
}

export function subscribeStore(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getStoreSnapshot(): PersistedState {
  return currentState;
}

export function getServerStoreSnapshot(): PersistedState {
  return EMPTY_STATE;
}

export const cartActions = {
  add(input: CartItemInput) {
    ensureStoreHydrated();
    const quantity = Math.max(1, Math.min(25, Math.floor(input.qty ?? 1)));
    const key = `${input.productId}:${input.variantId || input.variantLabel}`;
    const existing = currentState.cart.find((line) => line.key === key);
    const nextCart = existing
      ? currentState.cart.map((line) =>
          line.key === key ? { ...line, qty: Math.min(25, line.qty + quantity) } : line,
        )
      : [
          ...currentState.cart,
          {
            key,
            productId: input.productId,
            slug: input.slug,
            name: input.name,
            category: input.category,
            origin: input.origin,
            image: input.image,
            variantId: input.variantId,
            variantLabel: input.variantLabel,
            price: input.price,
            originalPrice: input.originalPrice,
            qty: quantity,
          },
        ];
    writeToStorage({ ...currentState, cart: nextCart });
  },
  updateQuantity(key: string, nextQty: number) {
    ensureStoreHydrated();
    const clamped = Math.floor(nextQty);
    const nextCart =
      clamped <= 0
        ? currentState.cart.filter((line) => line.key !== key)
        : currentState.cart.map((line) =>
            line.key === key ? { ...line, qty: Math.min(25, clamped) } : line,
          );
    writeToStorage({ ...currentState, cart: nextCart });
  },
  remove(key: string) {
    ensureStoreHydrated();
    writeToStorage({ ...currentState, cart: currentState.cart.filter((line) => line.key !== key) });
  },
  clearCart() {
    ensureStoreHydrated();
    writeToStorage({ ...currentState, cart: [] });
  },
  toggleWishlist(productId: string): boolean {
    ensureStoreHydrated();
    const exists = currentState.wishlist.includes(productId);
    const nextWishlist = exists
      ? currentState.wishlist.filter((id) => id !== productId)
      : [...currentState.wishlist, productId];
    writeToStorage({ ...currentState, wishlist: nextWishlist });
    return !exists;
  },
};
