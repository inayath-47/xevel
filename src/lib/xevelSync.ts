import { supabase } from './supabase'
import type {
  AddressRecord,
  CartItem,
  OrderRecord,
  RepairRequest,
  UserProfile,
  WishlistItem,
} from '../types'

interface RemoteHydrationPayload {
  profile?: Partial<UserProfile>
  orders?: OrderRecord[]
  wishlist?: WishlistItem[]
  repairs?: RepairRequest[]
  addresses?: AddressRecord[]
}

export async function fetchUserRemoteData(
  userId: string
): Promise<RemoteHydrationPayload | null> {
  if (!supabase) return null

  try {
    const [profileRes, ordersRes, wishlistRes, repairsRes, addressesRes] =
      await Promise.all([
        supabase
          .from('profiles')
          .select('full_name, email, phone')
          .eq('id', userId)
          .maybeSingle(),
        supabase
          .from('orders')
          .select(
            'order_code, status, total, preview_image, created_at, order_items(product_name, quantity, unit_price, image_url)'
          )
          .eq('user_id', userId)
          .order('created_at', { ascending: false }),
        supabase
          .from('wishlist_items')
          .select(
            'product_id, variant_label, product_name, subtitle, price, mrp, image_url, slug'
          )
          .eq('user_id', userId)
          .order('created_at', { ascending: false }),
        supabase
          .from('repair_requests')
          .select(
            'ticket_code, repair_type, device_model, service_mode, customer_name, phone, preferred_date, notes, estimated_price, status, image_url, created_at'
          )
          .eq('user_id', userId)
          .order('created_at', { ascending: false }),
        supabase
          .from('addresses')
          .select('id, label, full_name, phone, street, city, state, pincode, is_default')
          .eq('user_id', userId)
          .order('created_at', { ascending: true }),
      ])

    const payload: RemoteHydrationPayload = {}

    if (profileRes.data) {
      payload.profile = {
        name: profileRes.data.full_name,
        email: profileRes.data.email ?? undefined,
        phone: profileRes.data.phone ?? undefined,
      }
    }

    if (ordersRes.data && ordersRes.data.length > 0) {
      payload.orders = ordersRes.data.map((row) => {
        const rawItems = Array.isArray(row.order_items) ? row.order_items : []
        return {
          id: row.order_code,
          date: new Date(row.created_at).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          }),
          itemCount: rawItems.reduce(
            (sum: number, i: { quantity: number }) => sum + i.quantity,
            0
          ),
          total: row.total,
          status: row.status as OrderRecord['status'],
          image: row.preview_image || '/images/products/charger.jpg',
          items: rawItems.map(
            (i: {
              product_name: string
              quantity: number
              unit_price: number
              image_url: string | null
            }) => ({
              name: i.product_name,
              quantity: i.quantity,
              price: i.unit_price,
              image: i.image_url || '/images/products/charger.jpg',
            })
          ),
        }
      })
    }

    if (wishlistRes.data) {
      payload.wishlist = wishlistRes.data.map((w) => ({
        productId: w.product_id,
        variantLabel: w.variant_label ?? undefined,
        name: w.product_name,
        subtitle: w.subtitle ?? '',
        price: w.price,
        mrp: w.mrp ?? undefined,
        image: w.image_url || '/images/products/charger.jpg',
        slug: w.slug,
        selected: true,
      }))
    }

    if (repairsRes.data && repairsRes.data.length > 0) {
      payload.repairs = repairsRes.data.map((r) => ({
        id: r.ticket_code,
        repairType: r.repair_type,
        deviceModel: r.device_model,
        serviceMode: r.service_mode as RepairRequest['serviceMode'],
        customerName: r.customer_name,
        phone: r.phone,
        preferredDate: r.preferred_date,
        notes: r.notes ?? undefined,
        estimatedPrice: r.estimated_price,
        status: r.status as RepairRequest['status'],
        createdAt: new Date(r.created_at).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        image: r.image_url || '/images/products/display.jpg',
      }))
    }

    if (addressesRes.data && addressesRes.data.length > 0) {
      payload.addresses = addressesRes.data.map((a) => ({
        id: a.id,
        label: a.label,
        fullName: a.full_name,
        phone: a.phone,
        street: a.street,
        city: a.city,
        state: a.state,
        pincode: a.pincode,
        isDefault: a.is_default,
      }))
    }

    return payload
  } catch {
    return null
  }
}

export async function syncProfileToSupabase(
  userId: string,
  profile: UserProfile
): Promise<void> {
  if (!supabase) return
  await supabase.from('profiles').upsert({
    id: userId,
    full_name: profile.name,
    email: profile.email,
    phone: profile.phone,
    updated_at: new Date().toISOString(),
  })
}

export async function syncWishlistToggleToSupabase(
  userId: string,
  item: WishlistItem,
  added: boolean
): Promise<void> {
  if (!supabase) return
  if (added) {
    await supabase.from('wishlist_items').upsert(
      {
        user_id: userId,
        product_id: item.productId,
        variant_label: item.variantLabel ?? null,
        product_name: item.name,
        subtitle: item.subtitle,
        price: item.price,
        mrp: item.mrp ?? null,
        image_url: item.image,
        slug: item.slug,
      },
      { onConflict: 'user_id,product_id' }
    )
  } else {
    await supabase
      .from('wishlist_items')
      .delete()
      .eq('user_id', userId)
      .eq('product_id', item.productId)
  }
}

export async function syncWishlistRemoveBatchToSupabase(
  userId: string,
  productIds: string[]
): Promise<void> {
  if (!supabase || productIds.length === 0) return
  await supabase
    .from('wishlist_items')
    .delete()
    .eq('user_id', userId)
    .in('product_id', productIds)
}

export async function syncOrderToSupabase(
  userId: string,
  order: OrderRecord,
  items: CartItem[],
  address: AddressRecord,
  paymentMethod: string,
  subtotal: number,
  shipping: number
): Promise<void> {
  if (!supabase) return
  const { data: insertedOrder } = await supabase
    .from('orders')
    .insert({
      order_code: order.id,
      user_id: userId,
      status: order.status,
      subtotal,
      shipping,
      total: order.total,
      payment_method: paymentMethod,
      shipping_address: address,
      preview_image: order.image,
    })
    .select('id')
    .single()

  if (insertedOrder && items.length > 0) {
    await supabase.from('order_items').insert(
      items.map((i) => ({
        order_id: insertedOrder.id,
        user_id: userId,
        product_id: i.productId,
        variant_label: i.variantLabel ?? null,
        product_name: i.name,
        unit_price: i.price,
        quantity: i.quantity,
        image_url: i.image,
      }))
    )
  }
}

export async function syncRepairToSupabase(
  userId: string | null,
  repair: RepairRequest
): Promise<void> {
  if (!supabase) return
  await supabase.from('repair_requests').insert({
    ticket_code: repair.id,
    user_id: userId,
    repair_type: repair.repairType,
    device_model: repair.deviceModel,
    service_mode: repair.serviceMode,
    customer_name: repair.customerName,
    phone: repair.phone,
    preferred_date: repair.preferredDate,
    notes: repair.notes ?? null,
    estimated_price: repair.estimatedPrice,
    status: repair.status,
    image_url: repair.image,
  })
}

export async function syncAddressAddToSupabase(
  userId: string,
  address: AddressRecord
): Promise<void> {
  if (!supabase) return
  await supabase.from('addresses').insert({
    user_id: userId,
    label: address.label,
    full_name: address.fullName,
    phone: address.phone,
    street: address.street,
    city: address.city,
    state: address.state,
    pincode: address.pincode,
    is_default: address.isDefault,
  })
}
