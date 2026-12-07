import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { supabase } from '../lib/supabase'
import {
  fetchUserRemoteData,
  syncAddressAddToSupabase,
  syncOrderToSupabase,
  syncProfileToSupabase,
  syncRepairToSupabase,
  syncWishlistRemoveBatchToSupabase,
  syncWishlistToggleToSupabase,
} from '../lib/xevelSync'
import type {
  AddressRecord,
  CartItem,
  OrderRecord,
  Product,
  RepairRequest,
  UserProfile,
  WishlistItem,
} from '../types'

interface ToastMessage {
  id: number
  text: string
  type?: 'success' | 'info'
}

interface XevelState {
  cart: CartItem[]
  wishlist: WishlistItem[]
  repairRequests: RepairRequest[]
  orders: OrderRecord[]
  addresses: AddressRecord[]
  isLoggedIn: boolean
  supabaseUserId: string | null
  user: UserProfile
  searchQuery: string
  toasts: ToastMessage[]

  setSearchQuery: (query: string) => void
  addToast: (text: string, type?: 'success' | 'info') => void
  removeToast: (id: number) => void
  hydrateFromSupabase: (
    userId: string,
    fallbackProfile?: Partial<UserProfile>
  ) => Promise<void>

  addToCart: (product: Product, quantity?: number, variantId?: string) => void
  removeFromCart: (productId: string, variantId?: string) => void
  updateCartQuantity: (productId: string, quantity: number, variantId?: string) => void
  toggleCartItemSelected: (productId: string, variantId?: string) => void
  toggleSelectAllCart: (selected: boolean) => void
  removeSelectedCartItems: () => void
  clearCart: () => void

  toggleWishlist: (product: Product) => void
  removeFromWishlist: (productId: string) => void
  toggleWishlistSelected: (productId: string) => void
  toggleSelectAllWishlist: (selected: boolean) => void
  removeSelectedWishlistItems: () => void
  moveSelectedWishlistToCart: (products: Product[]) => void

  addRepairRequest: (
    request: Omit<RepairRequest, 'id' | 'status' | 'createdAt'>
  ) => RepairRequest
  placeOrder: (address: AddressRecord, paymentMethod: string) => OrderRecord

  loginUser: (profile?: Partial<UserProfile>) => void
  logoutUser: () => void
  updateProfile: (profile: Partial<UserProfile>) => void
  addAddress: (address: Omit<AddressRecord, 'id'>) => void
  removeAddress: (id: string) => void
  setDefaultAddress: (id: string) => void
}

const initialCart: CartItem[] = [
  {
    productId: 'xv-chr-33w',
    variantId: '33w',
    variantLabel: '33W (PD)',
    name: 'XEVEL 33W Fast Charger',
    subtitle: 'USB-C PD Wall Adapter',
    price: 899,
    mrp: 1299,
    image: '/images/products/charger.jpg',
    slug: 'xevel-33w-fast-charger',
    quantity: 1,
    selected: true,
  },
  {
    productId: 'xv-cbl-usbc',
    variantId: '1m',
    variantLabel: 'Black',
    name: 'XEVEL USB-C Cable',
    subtitle: 'Fast Charging (1 Meter)',
    price: 399,
    mrp: 499,
    image: '/images/products/cable.jpg',
    slug: 'xevel-usbc-fast-cable',
    quantity: 1,
    selected: true,
  },
  {
    productId: 'xv-aud-tws',
    variantId: 'std',
    variantLabel: 'Black',
    name: 'XEVEL Wireless Earbuds',
    subtitle: 'Stereo Sound',
    price: 1499,
    mrp: 2299,
    image: '/images/products/earbuds.jpg',
    slug: 'xevel-wireless-earbuds',
    quantity: 1,
    selected: true,
  },
]

const initialWishlist: WishlistItem[] = [
  {
    productId: 'xv-chr-33w',
    variantLabel: '33W (PD)',
    name: 'XEVEL 33W Fast Charger',
    subtitle: 'USB-C PD Wall Adapter',
    price: 899,
    mrp: 1299,
    image: '/images/products/charger.jpg',
    slug: 'xevel-33w-fast-charger',
    selected: true,
  },
  {
    productId: 'xv-aud-tws',
    variantLabel: 'Black',
    name: 'XEVEL Wireless Earbuds',
    subtitle: 'Stereo Sound',
    price: 1499,
    image: '/images/products/earbuds.jpg',
    slug: 'xevel-wireless-earbuds',
    selected: true,
  },
  {
    productId: 'xv-cbl-usbc',
    variantLabel: 'Black',
    name: 'XEVEL USB-C Cable',
    subtitle: 'Fast Charging (1 Meter)',
    price: 399,
    mrp: 499,
    image: '/images/products/cable.jpg',
    slug: 'xevel-usbc-fast-cable',
    selected: true,
  },
  {
    productId: 'xv-pb-10k',
    variantLabel: 'Black',
    name: 'XEVEL Power Bank',
    subtitle: '10000 mAh',
    price: 1299,
    image: '/images/products/powerbank.jpg',
    slug: 'xevel-power-bank-10000',
    selected: true,
  },
]

const initialRepairs: RepairRequest[] = [
  {
    id: 'XR2407',
    repairType: 'Display Replacement',
    deviceModel: 'iPhone 11',
    serviceMode: 'walk-in',
    customerName: 'Jani Mohammed',
    phone: '+91 91234 56789',
    preferredDate: '29 Nov 2026',
    estimatedPrice: 2800,
    status: 'Confirmed',
    createdAt: '29 Nov 2026',
    image: '/images/products/display.jpg',
  },
]

const initialOrders: OrderRecord[] = [
  {
    id: 'XEVL1042',
    date: '28 Nov 2026',
    itemCount: 2,
    total: 1798,
    status: 'Delivered',
    image: '/images/products/charger.jpg',
    items: [
      { name: 'XEVEL 33W Fast Charger', quantity: 1, price: 899, image: '/images/products/charger.jpg' },
      { name: 'XEVEL 33W Fast Charger (Gift)', quantity: 1, price: 899, image: '/images/products/charger.jpg' },
    ],
  },
  {
    id: 'XEVL1039',
    date: '20 Nov 2026',
    itemCount: 1,
    total: 1499,
    status: 'Delivered',
    image: '/images/products/earbuds.jpg',
    items: [
      { name: 'XEVEL Wireless Earbuds', quantity: 1, price: 1499, image: '/images/products/earbuds.jpg' },
    ],
  },
  {
    id: 'XEVL1031',
    date: '18 Nov 2026',
    itemCount: 2,
    total: 798,
    status: 'Processing',
    image: '/images/products/stand.jpg',
    items: [
      { name: 'XEVEL Magnetic Ring Stand', quantity: 2, price: 399, image: '/images/products/stand.jpg' },
    ],
  },
]

const initialAddresses: AddressRecord[] = [
  {
    id: 'addr-1',
    label: 'Home',
    fullName: 'Jani Mohammed',
    phone: '+91 91234 56789',
    street: 'Door No. 46-12-8, Danavaipeta Main Road',
    city: 'Rajahmundry',
    state: 'Andhra Pradesh',
    pincode: '533103',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Work',
    fullName: 'Jani Mohammed',
    phone: '+91 91234 56789',
    street: '2nd Floor, Morampudi Junction Tech Plaza',
    city: 'Rajahmundry',
    state: 'Andhra Pradesh',
    pincode: '533107',
    isDefault: false,
  },
]

export const useXevelStore = create<XevelState>()(
  persist(
    (set, get) => ({
      cart: initialCart,
      wishlist: initialWishlist,
      repairRequests: initialRepairs,
      orders: initialOrders,
      addresses: initialAddresses,
      isLoggedIn: true,
      supabaseUserId: null,
      user: {
        name: 'Jani Mohammed',
        email: 'jani@xevel.in',
        phone: '+91 91234 56789',
      },
      searchQuery: '',
      toasts: [],

      hydrateFromSupabase: async (userId, fallbackProfile) => {
        set((state) => ({
          isLoggedIn: true,
          supabaseUserId: userId,
          user: { ...state.user, ...fallbackProfile },
        }))
        const remote = await fetchUserRemoteData(userId)
        if (!remote) return
        set((state) => ({
          user: { ...state.user, ...remote.profile },
          orders: remote.orders ?? state.orders,
          wishlist: remote.wishlist ?? state.wishlist,
          repairRequests: remote.repairs ?? state.repairRequests,
          addresses: remote.addresses ?? state.addresses,
        }))
      },

      setSearchQuery: (query) => set({ searchQuery: query }),

      addToast: (text, type = 'success') => {
        const id = Date.now() + Math.floor(Math.random() * 1000)
        set((state) => ({ toasts: [...state.toasts, { id, text, type }] }))
        setTimeout(() => {
          set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }))
        }, 3000)
      },

      removeToast: (id) =>
        set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),

      addToCart: (product, quantity = 1, variantId) => {
        const variant = variantId
          ? product.variants?.find((v) => v.id === variantId)
          : product.variants?.[0]

        const resolvedVariantId = variant?.id ?? 'default'
        const resolvedVariantLabel = variant?.label ?? product.defaultVariant
        const price = variant?.price ?? product.price
        const mrp = variant?.mrp ?? product.mrp

        set((state) => {
          const existing = state.cart.find(
            (item) =>
              item.productId === product.id &&
              (item.variantId ?? 'default') === resolvedVariantId
          )
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.productId === product.id &&
                (item.variantId ?? 'default') === resolvedVariantId
                  ? { ...item, quantity: item.quantity + quantity, selected: true }
                  : item
              ),
            }
          }
          return {
            cart: [
              ...state.cart,
              {
                productId: product.id,
                variantId: resolvedVariantId,
                variantLabel: resolvedVariantLabel,
                name: product.name,
                subtitle: product.subtitle,
                price,
                mrp,
                image: product.image,
                slug: product.slug,
                quantity,
                selected: true,
              },
            ],
          }
        })
        get().addToast(`Added ${product.name} to cart`)
      },

      removeFromCart: (productId, variantId) =>
        set((state) => ({
          cart: state.cart.filter(
            (item) =>
              !(
                item.productId === productId &&
                (variantId ? (item.variantId ?? 'default') === variantId : true)
              )
          ),
        })),

      updateCartQuantity: (productId, quantity, variantId) =>
        set((state) => ({
          cart:
            quantity <= 0
              ? state.cart.filter(
                  (item) =>
                    !(
                      item.productId === productId &&
                      (variantId ? (item.variantId ?? 'default') === variantId : true)
                    )
                )
              : state.cart.map((item) =>
                  item.productId === productId &&
                  (variantId ? (item.variantId ?? 'default') === variantId : true)
                    ? { ...item, quantity }
                    : item
                ),
        })),

      toggleCartItemSelected: (productId, variantId) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.productId === productId &&
            (variantId ? (item.variantId ?? 'default') === variantId : true)
              ? { ...item, selected: !item.selected }
              : item
          ),
        })),

      toggleSelectAllCart: (selected) =>
        set((state) => ({
          cart: state.cart.map((item) => ({ ...item, selected })),
        })),

      removeSelectedCartItems: () =>
        set((state) => ({
          cart: state.cart.filter((item) => !item.selected),
        })),

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (product) => {
        const uid = get().supabaseUserId
        const existingItem = get().wishlist.find(
          (item) => item.productId === product.id
        )
        if (existingItem) {
          set((state) => ({
            wishlist: state.wishlist.filter((item) => item.productId !== product.id),
          }))
          if (uid) void syncWishlistToggleToSupabase(uid, existingItem, false)
          get().addToast(`Removed ${product.name} from wishlist`, 'info')
        } else {
          const newItem: WishlistItem = {
            productId: product.id,
            variantLabel: product.defaultVariant ?? 'Black',
            name: product.name,
            subtitle: product.subtitle,
            price: product.price,
            mrp: product.mrp,
            image: product.image,
            slug: product.slug,
            selected: true,
          }
          set((state) => ({
            wishlist: [...state.wishlist, newItem],
          }))
          if (uid) void syncWishlistToggleToSupabase(uid, newItem, true)
          get().addToast(`Saved ${product.name} to wishlist`)
        }
      },

      removeFromWishlist: (productId) => {
        const uid = get().supabaseUserId
        set((state) => ({
          wishlist: state.wishlist.filter((item) => item.productId !== productId),
        }))
        if (uid) void syncWishlistRemoveBatchToSupabase(uid, [productId])
      },

      toggleWishlistSelected: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.map((item) =>
            item.productId === productId ? { ...item, selected: !item.selected } : item
          ),
        })),

      toggleSelectAllWishlist: (selected) =>
        set((state) => ({
          wishlist: state.wishlist.map((item) => ({ ...item, selected })),
        })),

      removeSelectedWishlistItems: () => {
        const uid = get().supabaseUserId
        const removedIds = get()
          .wishlist.filter((i) => i.selected)
          .map((i) => i.productId)
        set((state) => ({
          wishlist: state.wishlist.filter((item) => !item.selected),
        }))
        if (uid) void syncWishlistRemoveBatchToSupabase(uid, removedIds)
      },

      moveSelectedWishlistToCart: (products) => {
        const selectedItems = get().wishlist.filter((w) => w.selected)
        selectedItems.forEach((w) => {
          const prod = products.find((p) => p.id === w.productId)
          if (prod) {
            get().addToCart(prod, 1)
          }
        })
      },

      addRepairRequest: (request) => {
        const num = Math.floor(2408 + Math.random() * 500)
        const newReq: RepairRequest = {
          ...request,
          id: `XR${num}`,
          status: 'Confirmed',
          createdAt: new Date().toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          }),
        }
        set((state) => ({
          repairRequests: [newReq, ...state.repairRequests],
        }))
        void syncRepairToSupabase(get().supabaseUserId, newReq)
        get().addToast(`Repair request #${newReq.id} confirmed!`)
        return newReq
      },

      placeOrder: (address, paymentMethod) => {
        const selectedCart = get().cart.filter((i) => i.selected)
        const itemsToOrder = selectedCart.length > 0 ? selectedCart : get().cart
        const subtotal = itemsToOrder.reduce((sum, i) => sum + i.price * i.quantity, 0)
        const shipping = subtotal > 999 || subtotal === 0 ? 0 : 79
        const total = subtotal + shipping
        const idNum = Math.floor(1043 + Math.random() * 900)
        const newOrder: OrderRecord = {
          id: `XEVL${idNum}`,
          date: new Date().toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          }),
          itemCount: itemsToOrder.reduce((sum, i) => sum + i.quantity, 0),
          total,
          status: 'Processing',
          image: itemsToOrder[0]?.image ?? '/images/products/charger.jpg',
          items: itemsToOrder.map((i) => ({
            name: i.name,
            quantity: i.quantity,
            price: i.price,
            image: i.image,
          })),
        }
        set((state) => ({
          orders: [newOrder, ...state.orders],
          cart: state.cart.filter((i) => !itemsToOrder.includes(i)),
        }))
        const uid = get().supabaseUserId
        if (uid) {
          void syncOrderToSupabase(
            uid,
            newOrder,
            itemsToOrder,
            address,
            paymentMethod,
            subtotal,
            shipping
          )
        }
        get().addToast(`Order #${newOrder.id} placed successfully!`)
        return newOrder
      },

      loginUser: (profile) =>
        set((state) => ({
          isLoggedIn: true,
          user: { ...state.user, ...profile },
        })),

      logoutUser: () => {
        if (supabase) {
          void supabase.auth.signOut()
        }
        set({ isLoggedIn: false, supabaseUserId: null })
      },

      updateProfile: (profile) => {
        const updated = { ...get().user, ...profile }
        set({ user: updated })
        const uid = get().supabaseUserId
        if (uid) void syncProfileToSupabase(uid, updated)
      },

      addAddress: (address) => {
        const id = `addr-${Date.now()}`
        const created: AddressRecord = { ...address, id }
        set((state) => {
          const next = address.isDefault
            ? state.addresses.map((a) => ({ ...a, isDefault: false }))
            : state.addresses
          return {
            addresses: [...next, created],
          }
        })
        const uid = get().supabaseUserId
        if (uid) void syncAddressAddToSupabase(uid, created)
      },

      removeAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.filter((a) => a.id !== id),
        })),

      setDefaultAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.map((a) => ({ ...a, isDefault: a.id === id })),
        })),
    }),
    {
      name: 'xevel-store-v2',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        repairRequests: state.repairRequests,
        orders: state.orders,
        addresses: state.addresses,
        isLoggedIn: state.isLoggedIn,
        user: state.user,
      }),
    }
  )
)
