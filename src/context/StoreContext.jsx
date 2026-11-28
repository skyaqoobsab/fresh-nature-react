import { createContext, useContext, useEffect, useState } from 'react'
import { ALL_PRODUCTS, SAMPLE_ADDRESSES, SAMPLE_ORDERS } from '../data/catalogData'
import { useAuth } from './AuthContext'

const StoreContext = createContext(null)

const CARTS_STORAGE_KEY = 'fresh_nature_user_carts_v3'
const WISHLISTS_STORAGE_KEY = 'fresh_nature_user_wishlists_v3'
const COUPONS_STORAGE_KEY = 'fresh_nature_user_coupons_v3'
const ADDRESS_STORAGE_KEY = 'fresh_nature_address_v1'
const ORDERS_STORAGE_KEY = 'fresh_nature_orders_v1'

// Clean up stale hardcoded demo keys from legacy versions once on module load
if (typeof window !== 'undefined') {
  try {
    localStorage.removeItem('fresh_nature_cart_v2')
    localStorage.removeItem('fresh_nature_wishlist_v1')
    localStorage.removeItem('fresh_nature_cart')
    localStorage.removeItem('fresh_nature_wishlist')
  } catch (e) {
    console.error(e)
  }
}

let toastCounter = 0
let orderCounter = 1000

function generateOrderId() {
  orderCounter += 1
  return `ORD-${Date.now().toString().slice(-4)}${orderCounter}`
}

function generateAddressId() {
  return `addr-${Date.now().toString().slice(-6)}`
}

export function StoreProvider({ children }) {
  const { currentUser } = useAuth()
  // Active identity key for user-specific data isolation
  const userKey = currentUser ? `user_${currentUser.uid}` : 'guest'

  // 1. Carts mapped by userKey (empty array by default for new visitors & users)
  const [carts, setCarts] = useState(() => {
    try {
      const saved = localStorage.getItem(CARTS_STORAGE_KEY)
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })

  // 2. Wishlists mapped by userKey (empty array by default)
  const [wishlists, setWishlists] = useState(() => {
    try {
      const saved = localStorage.getItem(WISHLISTS_STORAGE_KEY)
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })

  // 3. Coupons mapped by userKey (empty by default, no coupon pre-applied)
  const [coupons, setCoupons] = useState(() => {
    try {
      const saved = localStorage.getItem(COUPONS_STORAGE_KEY)
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })

  // 4. Addresses & Selected Address
  const [addresses, setAddresses] = useState(() => {
    try {
      const saved = localStorage.getItem(ADDRESS_STORAGE_KEY)
      return saved ? JSON.parse(saved) : SAMPLE_ADDRESSES
    } catch {
      return SAMPLE_ADDRESSES
    }
  })
  const [selectedAddressId, setSelectedAddressId] = useState(SAMPLE_ADDRESSES[0]?.id || '')

  // 5. Orders History
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY)
      return saved ? JSON.parse(saved) : SAMPLE_ORDERS
    } catch {
      return SAMPLE_ORDERS
    }
  })

  // 6. User profile fallback
  const [user, setUser] = useState({
    name: currentUser?.displayName || 'Aarav Sharma',
    email: currentUser?.email || 'aarav.sharma@example.com',
    phone: '+91 98765 43210',
    memberSince: 'March 2024',
    tier: 'Nature Gold Member',
  })

  // 7. Toast notification queue
  const [toasts, setToasts] = useState([])

  const showToast = (message, type = 'success') => {
    toastCounter += 1
    const id = toastCounter
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3200)
  }

  // Active user data slices
  const cartItems = carts[userKey] || []
  const wishlistIds = wishlists[userKey] || []
  const currentCoupon = coupons[userKey] || { code: '', percent: 0 }
  const couponCode = currentCoupon.code || ''
  const couponDiscountPercent = currentCoupon.percent || 0

  // Sync addresses and orders
  useEffect(() => {
    try {
      localStorage.setItem(ADDRESS_STORAGE_KEY, JSON.stringify(addresses))
    } catch (e) {
      console.error(e)
    }
  }, [addresses])

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))
    } catch (e) {
      console.error(e)
    }
  }, [orders])

  // Cart operations
  const addToCart = (product, qty = 1, packSize = null) => {
    const validQty = Math.max(1, Number(qty) || 1)
    setCarts((prevCarts) => {
      const userCart = prevCarts[userKey] || []
      const existingIndex = userCart.findIndex((item) => item.id === product.id)
      let updatedUserCart
      if (existingIndex > -1) {
        updatedUserCart = userCart.map((item, idx) =>
          idx === existingIndex ? { ...item, qty: item.qty + validQty } : item,
        )
      } else {
        updatedUserCart = [
          ...userCart,
          {
            id: product.id,
            slug: product.slug || product.id,
            name: product.name,
            price: product.price,
            mrp: product.mrp || Math.round(product.price * 1.2),
            weight: packSize || product.weight || '1 unit',
            image: product.image || '/images/stitch/stitch-2c73aad21928.jpg',
            qty: validQty,
          },
        ]
      }
      const nextCarts = { ...prevCarts, [userKey]: updatedUserCart }
      try {
        localStorage.setItem(CARTS_STORAGE_KEY, JSON.stringify(nextCarts))
      } catch (e) {
        console.error(e)
      }
      return nextCarts
    })
    showToast(`Added ${validQty}x ${product.name} to Cart`)
  }

  const updateQty = (productId, delta) => {
    setCarts((prevCarts) => {
      const userCart = prevCarts[userKey] || []
      const updatedUserCart = userCart
        .map((item) => {
          if (item.id === productId) {
            const newQty = item.qty + delta
            return newQty > 0 ? { ...item, qty: newQty } : null
          }
          return item
        })
        .filter(Boolean)
      const nextCarts = { ...prevCarts, [userKey]: updatedUserCart }
      try {
        localStorage.setItem(CARTS_STORAGE_KEY, JSON.stringify(nextCarts))
      } catch (e) {
        console.error(e)
      }
      return nextCarts
    })
  }

  const removeFromCart = (productId) => {
    setCarts((prevCarts) => {
      const userCart = prevCarts[userKey] || []
      const updatedUserCart = userCart.filter((item) => item.id !== productId)
      const nextCarts = { ...prevCarts, [userKey]: updatedUserCart }
      try {
        localStorage.setItem(CARTS_STORAGE_KEY, JSON.stringify(nextCarts))
      } catch (e) {
        console.error(e)
      }
      return nextCarts
    })
    showToast('Item removed from cart', 'info')
  }

  const clearCart = () => {
    setCarts((prevCarts) => {
      const nextCarts = { ...prevCarts, [userKey]: [] }
      try {
        localStorage.setItem(CARTS_STORAGE_KEY, JSON.stringify(nextCarts))
      } catch (e) {
        console.error(e)
      }
      return nextCarts
    })
  }

  // Wishlist operations
  const toggleWishlist = (productId) => {
    setWishlists((prevWishlists) => {
      const userWishlist = prevWishlists[userKey] || []
      const exists = userWishlist.includes(productId)
      const nextWishlist = exists
        ? userWishlist.filter((id) => id !== productId)
        : [...userWishlist, productId]
      const nextWishlists = { ...prevWishlists, [userKey]: nextWishlist }
      try {
        localStorage.setItem(WISHLISTS_STORAGE_KEY, JSON.stringify(nextWishlists))
      } catch (e) {
        console.error(e)
      }
      showToast(
        exists ? 'Removed from Wishlist' : 'Saved to Wishlist ❤️',
        exists ? 'info' : 'success',
      )
      return nextWishlists
    })
  }

  const isInWishlist = (productId) => wishlistIds.includes(productId)

  // Coupon handling
  const applyCoupon = (code) => {
    const clean = code.trim().toUpperCase()
    let newCoupon = null
    if (clean === 'FRESH20') {
      newCoupon = { code: 'FRESH20', percent: 20 }
      showToast('Coupon FRESH20 applied: 20% discount!', 'success')
    } else if (clean === 'ORGANIC10') {
      newCoupon = { code: 'ORGANIC10', percent: 10 }
      showToast('Coupon ORGANIC10 applied: 10% discount!', 'success')
    } else {
      showToast('Invalid coupon code. Try FRESH20', 'error')
      return { success: false, message: 'Invalid coupon code' }
    }

    setCoupons((prevCoupons) => {
      const nextCoupons = { ...prevCoupons, [userKey]: newCoupon }
      try {
        localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(nextCoupons))
      } catch (e) {
        console.error(e)
      }
      return nextCoupons
    })
    return { success: true, message: `Coupon ${newCoupon.code} applied!` }
  }

  const removeCoupon = () => {
    setCoupons((prevCoupons) => {
      const nextCoupons = { ...prevCoupons, [userKey]: { code: '', percent: 0 } }
      try {
        localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(nextCoupons))
      } catch (e) {
        console.error(e)
      }
      return nextCoupons
    })
    showToast('Coupon removed', 'info')
  }

  // Address operations
  const addAddress = (newAddr) => {
    const id = generateAddressId()
    const addr = { ...newAddr, id }
    setAddresses((prev) => [...prev, addr])
    setSelectedAddressId(id)
    showToast('Delivery address saved')
    return id
  }

  // Create Order
  const createOrder = (paymentMethod = 'UPI / Google Pay') => {
    const orderId = generateOrderId()
    const newOrder = {
      id: orderId,
      date: new Date().toISOString().split('T')[0],
      status: 'Harvesting',
      statusTone: 'info',
      eta: 'Today within 3 Hours (Express Delivery)',
      deliveryPartner: 'FreshExpress Fleet #12',
      paymentMethod,
      items: [...cartItems],
      subtotal,
      deliveryFee,
      discount: discountAmount,
      total: totalAmount,
      address: addresses.find((a) => a.id === selectedAddressId) || addresses[0],
      timeline: [
        {
          title: 'Order Placed & Confirmed',
          time: 'Just Now',
          desc: 'Your harvest request has reached our climate-controlled farm hub.',
          completed: true,
          current: true,
        },
        {
          title: 'Quality Check & Packing',
          time: 'In 30 mins',
          desc: 'Freshly packed into eco-friendly biodegradable bags.',
          completed: false,
        },
        {
          title: 'Dispatched with Cold-Chain Fleet',
          time: 'In 1 hour',
          desc: 'Refrigerated electric bike courier out for delivery.',
          completed: false,
        },
        {
          title: 'Delivered to Doorstep',
          time: 'In ~2-3 hours',
          desc: 'Contactless handover with natural freshness guarantee.',
          completed: false,
        },
      ],
    }
    setOrders((prev) => [newOrder, ...prev])
    clearCart()
    return newOrder
  }

  // Accurate Calculations: 0 when cart is empty
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0)
  const deliveryFee = subtotal === 0 || subtotal >= 499 ? 0 : 49
  const discountAmount =
    subtotal > 0 && couponDiscountPercent > 0
      ? Math.round((subtotal * couponDiscountPercent) / 100)
      : 0
  const gstAmount = subtotal > 0 ? Math.round(subtotal * 0.05) : 0
  const totalAmount =
    subtotal > 0 ? Math.max(0, subtotal - discountAmount + deliveryFee + gstAmount) : 0
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0)
  const wishlistCount = wishlistIds.length

  const wishlistProducts = ALL_PRODUCTS.filter((prod) => wishlistIds.includes(prod.id))
  const selectedAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0]

  const value = {
    cartItems,
    wishlistIds,
    wishlistProducts,
    cartCount,
    cartTotal: subtotal,
    wishlistCount,
    subtotal,
    deliveryFee,
    couponCode,
    couponDiscountPercent,
    discountAmount,
    gstAmount,
    totalAmount,
    addresses,
    selectedAddressId,
    selectedAddress,
    orders,
    user,
    toasts,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isInWishlist,
    applyCoupon,
    removeCoupon,
    addAddress,
    setSelectedAddressId,
    createOrder,
    setUser,
    showToast,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) {
    throw new Error('useStore must be used inside a StoreProvider')
  }
  return ctx
}
