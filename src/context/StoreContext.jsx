import { createContext, useContext, useEffect, useState } from 'react'
import { ALL_PRODUCTS, SAMPLE_ADDRESSES, SAMPLE_ORDERS } from '../data/catalogData'

const StoreContext = createContext(null)

const CART_STORAGE_KEY = 'fresh_nature_cart_v2'
const WISHLIST_STORAGE_KEY = 'fresh_nature_wishlist_v1'
const ADDRESS_STORAGE_KEY = 'fresh_nature_address_v1'
const ORDERS_STORAGE_KEY = 'fresh_nature_orders_v1'

const INITIAL_CART = [
  {
    id: 'kashmiri-apples',
    slug: 'kashmiri-apples',
    name: 'Organic Kashmiri Apples',
    weight: '1 kg Net Box',
    price: 180,
    mrp: 220,
    image: '/images/stitch/stitch-8d28332457e0.jpg',
    qty: 2,
  },
  {
    id: 'california-almonds',
    slug: 'california-almonds',
    name: 'California Raw Almonds',
    weight: '500 g Box',
    price: 480,
    mrp: 550,
    image: '/images/stitch/stitch-9dc8e0bceb6e.jpg',
    qty: 1,
  },
  {
    id: 'virgin-coconut-oil',
    slug: 'virgin-coconut-oil',
    name: 'Cold Pressed Virgin Coconut Oil',
    weight: '500 ml Glass Jar',
    price: 349,
    mrp: 399,
    image: '/images/stitch/stitch-ade6d86fbf4c.jpg',
    qty: 1,
  },
]

const INITIAL_WISHLIST = [
  'kashmiri-apples',
  'hass-avocado',
  'organic-chia-seeds',
  'cold-pressed-green-elixir',
]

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
  // 1. Cart Items with localStorage
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY)
      return saved ? JSON.parse(saved) : INITIAL_CART
    } catch {
      return INITIAL_CART
    }
  })

  // 2. Wishlist IDs with localStorage
  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY)
      return saved ? JSON.parse(saved) : INITIAL_WISHLIST
    } catch {
      return INITIAL_WISHLIST
    }
  })

  // 3. Coupon state
  const [couponCode, setCouponCode] = useState('FRESH20')
  const [couponDiscountPercent, setCouponDiscountPercent] = useState(20)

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

  // 6. User Auth mock
  const [user, setUser] = useState({
    name: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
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

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
    } catch (e) {
      console.error(e)
    }
  }, [cartItems])

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds))
    } catch (e) {
      console.error(e)
    }
  }, [wishlistIds])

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
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === product.id)
      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, qty: item.qty + qty } : item,
        )
      }
      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug || product.id,
          name: product.name,
          price: product.price,
          mrp: product.mrp || Math.round(product.price * 1.2),
          weight: packSize || product.weight || '1 unit',
          image: product.image || '/images/stitch/stitch-2c73aad21928.jpg',
          qty,
        },
      ]
    })
    showToast(`Added ${qty}x ${product.name} to Cart`)
  }

  const updateQty = (productId, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === productId) {
            const newQty = item.qty + delta
            return newQty > 0 ? { ...item, qty: newQty } : null
          }
          return item
        })
        .filter(Boolean),
    )
  }

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId))
    showToast('Item removed from cart', 'info')
  }

  const clearCart = () => {
    setCartItems([])
  }

  // Wishlist operations
  const toggleWishlist = (productId) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId)
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId]
      showToast(
        exists ? 'Removed from Wishlist' : 'Saved to Wishlist ❤️',
        exists ? 'info' : 'success',
      )
      return next
    })
  }

  const isInWishlist = (productId) => wishlistIds.includes(productId)

  // Coupon handling
  const applyCoupon = (code) => {
    const clean = code.trim().toUpperCase()
    if (clean === 'FRESH20') {
      setCouponCode('FRESH20')
      setCouponDiscountPercent(20)
      showToast('Coupon FRESH20 applied: 20% discount!', 'success')
      return { success: true, message: 'Coupon FRESH20 applied!' }
    } else if (clean === 'ORGANIC10') {
      setCouponCode('ORGANIC10')
      setCouponDiscountPercent(10)
      showToast('Coupon ORGANIC10 applied: 10% discount!', 'success')
      return { success: true, message: 'Coupon ORGANIC10 applied!' }
    }
    showToast('Invalid coupon code. Try FRESH20', 'error')
    return { success: false, message: 'Invalid coupon code' }
  }

  const removeCoupon = () => {
    setCouponCode('')
    setCouponDiscountPercent(0)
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

  // Calculations
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0)
  const deliveryFee = subtotal === 0 || subtotal >= 499 ? 0 : 49
  const discountAmount = Math.round((subtotal * couponDiscountPercent) / 100)
  const gstAmount = Math.round(subtotal * 0.05)
  const totalAmount = Math.max(0, subtotal - discountAmount + deliveryFee + gstAmount)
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
