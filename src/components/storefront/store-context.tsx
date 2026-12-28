import { createContext, useContext, useEffect, useState, useRef, type ReactNode } from 'react';
import { catalog } from '@/lib/catalog';
import { initialState, loadStore, saveStore, type StoreState } from '@/lib/store-storage';
type Overlay = 'cart' | 'account' | 'wishlist' | 'fulfillment' | null;
type Store = { state: StoreState; update: (fn: (s: StoreState) => StoreState) => void; overlay: Overlay; setOverlay: (v: Overlay) => void; toast: (v: string) => void; add: (id: string) => void; wish: (id: string) => void; notice: string; ready: boolean };
const Context = createContext<Store | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(initialState);
  const [ready, setReady] = useState(false);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [notice, setNotice] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => { const saved = loadStore(); setState({...saved, cart: saved.cart.filter(i => catalog.products.some(p => p.id === i.productId)), wishlist: saved.wishlist.filter(id => catalog.products.some(p => p.id === id))}); setReady(true); return () => { if (timer.current) clearTimeout(timer.current); }; }, []);
  useEffect(() => { if (ready) saveStore(state); }, [state, ready]);
  function toast(v: string) { setNotice(v); if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(() => setNotice(''), 3000); }
  function update(fn: (s: StoreState) => StoreState) { setState(fn); }
  function add(id: string) { update(s => ({...s, cart: s.cart.some(i => i.productId === id) ? s.cart.map(i => i.productId === id ? {...i, qty: i.qty + 1} : i) : [...s.cart, {productId: id, qty: 1}]})); toast(`Added ${catalog.products.find(p => p.id === id)?.name ?? 'item'} to your bag`); }
  function wish(id: string) { update(s => ({...s, wishlist: s.wishlist.includes(id) ? s.wishlist.filter(x => x !== id) : [...s.wishlist, id]})); }
  return <Context.Provider value={{state, update, overlay, setOverlay, toast, add, wish, notice, ready}}>{children}</Context.Provider>;
}
export function useStore() { const s = useContext(Context); if (!s) throw new Error('StoreProvider is required'); return s; }
