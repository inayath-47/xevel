export type ProductCategory =
  | 'Chargers & Adapters'
  | 'Cables'
  | 'Audio (Earphones)'
  | 'Power Banks'
  | 'Mobile Accessories'
  | 'Repair Parts'

export interface ProductVariant {
  id: string
  label: string
  price: number
  mrp?: number
  sku: string
}

export interface Product {
  id: string
  slug: string
  name: string
  subtitle: string
  category: ProductCategory
  brand: string
  price: number
  mrp?: number
  rating: number
  reviewCount: number
  inStock: boolean
  stockCount: number
  sku: string
  image: string
  gallery: string[]
  featured?: boolean
  bestSeller?: boolean
  defaultVariant?: string
  variants?: ProductVariant[]
  highlights?: { title: string; subtitle: string; icon: string }[]
  description: string
  bulletPoints: string[]
  specifications: { label: string; value: string }[]
  boxContents: string[]
}

export interface CartItem {
  productId: string
  variantId?: string
  variantLabel?: string
  name: string
  subtitle: string
  price: number
  mrp?: number
  image: string
  slug: string
  quantity: number
  selected: boolean
}

export interface WishlistItem {
  productId: string
  variantLabel?: string
  name: string
  subtitle: string
  price: number
  mrp?: number
  image: string
  slug: string
  selected: boolean
}

export type ServiceMode = 'walk-in' | 'mail-in'

export interface RepairRequest {
  id: string
  repairType: string
  deviceModel: string
  serviceMode: ServiceMode
  customerName: string
  phone: string
  preferredDate: string
  notes?: string
  estimatedPrice: number
  status: 'Confirmed' | 'In Diagnosis' | 'Repairing' | 'Completed'
  createdAt: string
  image: string
}

export interface OrderItemSummary {
  name: string
  quantity: number
  price: number
  image: string
}

export interface OrderRecord {
  id: string
  date: string
  itemCount: number
  total: number
  status: 'Delivered' | 'Processing' | 'Shipped'
  image: string
  items: OrderItemSummary[]
}

export interface AddressRecord {
  id: string
  label: string
  fullName: string
  phone: string
  street: string
  city: string
  state: string
  pincode: string
  isDefault: boolean
}

export interface UserProfile {
  name: string
  email: string
  phone: string
}
