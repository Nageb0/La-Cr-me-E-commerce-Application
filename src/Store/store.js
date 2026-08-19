import { create } from "zustand";
import {createJSONStorage, persist} from "zustand/middleware"
import toast from "react-hot-toast";
export const ApiUrl = "http://localhost:1338";
export const useDarkMode = create((set) => ({
  value: "",
  ToggleMode: () =>
    set((state) => {
      const newValue = !state.value;
      document.documentElement.classList.toggle("dark", newValue);
      return { value: newValue };
    }),
}));

export const useActivePage = create((set) => ({
  value: 1,
  setActivePage: (newValue) => set({ value: newValue }),
}));

const getStoredWichList = () => {
  try {
    const data = localStorage.getItem("wichlist");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};


export const useCategoriesStore = create((set) => ({
  category: [],
  selectedCategories: [],
  openCategory: null,

  setCategory: (data) => set({ category: data }),

  toggleCategory: (id) =>
    set((state) => ({
      openCategory: state.openCategory === id ? null : id,
    })),

    setSelectedCategories: (categories) =>
  set({ selectedCategories: categories }),

  handleCategory: (id) =>
    set((state) => ({
      selectedCategories: state.selectedCategories.includes(id)
        ? state.selectedCategories.filter((item) => item !== id)
        : [...state.selectedCategories, id],
    })),
}));



export const useSideHeader = create((set) => ({
value : false ,
openSideHeader : () => set({value : true}) ,
closeSideHeader : () => set({value : false})
}))

export const useWichListModal = create((set) => ({
  value: false,
  products: getStoredWichList(),
  openModal: () => set({ value: true }),
  closeModal: () => set({ value: false }),
  addToWichList: (product) =>
    set((state) => {
      const updated = [...state.products, product];
      localStorage.setItem("wichlist", JSON.stringify(updated));
      return { products: updated };
    }),
  removeFromWichList: (documentId) =>
    set((state) => {
      const updated = state.products.filter((p) => p.documentId !== documentId);
      localStorage.setItem("wichlist", JSON.stringify(updated));
      return { products: updated };
    }),
}));

export const useShopCart = create(
    persist(                         
    (set , get) => ({
            value: false,
      items: [],

      openCart: () => set({ value: true }),
      closeCart: () => set({ value: false }),

      addToCart: (product) =>
        set((state) => {
          const findItem = state.items.find(
            (i) => i.documentId === product.documentId,
          );
          if (findItem) {
            return {
              items: state.items.map((item) =>
                item.documentId === product.documentId
                  ? { ...item, qty: item.qty + 1 }
                  : item,
              ),
            };
          }
          return { items: [...state.items, { ...product, qty: 1 }] };
        }),

      removeFromCart: (documentId) =>
        set((state) => ({
          items: state.items.filter((i) => i.documentId !== documentId),
        })),

      increase: (documentId) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.documentId === documentId
              ? { ...item, qty: item.qty + 1 }
              : item,
          ),
        })),

      deCrease: (documentId) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.documentId === documentId
              ? { ...item, qty: item.qty > 1 ? item.qty - 1 : 1 }
              : item,
          ),
        })),

      reset: (documentId) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.documentId === documentId ? { ...item, qty: 1 } : item,
          ),
        })),

      clearCart: () => set({ items: [] }),

      getTotalPrice: () =>
        get().items.reduce(
          (total, el) => total + (el.price ?? 0) * (el.qty ?? 1),
          0,
        ),

      getShippingPrice: () => {
        const subtotal = get().getTotalPrice();
        return subtotal === 0 ? 0 : subtotal >= 1000 ? 0 : 60;
      },

      getFinalTotal: () => get().getTotalPrice() + get().getShippingPrice(),
    }),
    {
      name: "Shop-Cart",             
      storage : createJSONStorage(() => localStorage),
      partialize : (state) => ({items : state.items})
    }
  )
);


  
