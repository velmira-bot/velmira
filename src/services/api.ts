import { Product, Order, Coupon, User, Review } from '../types';
import { INITIAL_PRODUCTS, INITIAL_COUPONS, INITIAL_REVIEWS } from '../data/initialProducts';

const API_BASE = '/api';

// Local storage keys for resilience & fallback
const LS_KEYS = {
  PRODUCTS: 'velmira_products_cache_v11',
  CUSTOM_PRODUCTS: 'velmira_custom_products_v1',
  DELETED_PRODUCT_IDS: 'velmira_deleted_product_ids_v1',
  ORDERS: 'velmira_orders_cache',
  COUPONS: 'velmira_coupons_cache',
  WISHLIST: 'velmira_wishlist_cache',
  CART: 'velmira_cart_cache',
  USER: 'velmira_user_cache',
  REVIEWS: 'velmira_reviews_cache',
};

// Helper: Local storage getter & setter
function getLocal<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setLocal<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn('LocalStorage error:', err);
  }
}

function mergeWithLocalOverrides(baseProducts: Product[]): Product[] {
  const deletedIds = new Set(getLocal<string[]>(LS_KEYS.DELETED_PRODUCT_IDS, []));
  const customProducts = getLocal<Product[]>(LS_KEYS.CUSTOM_PRODUCTS, []);

  const customMap = new Map<string, Product>();
  customProducts.forEach(p => {
    if (!deletedIds.has(p.id)) {
      customMap.set(p.id, p);
    }
  });

  // Base products (filtered for deletions, replaced if locally edited)
  const mergedBase = baseProducts
    .filter(p => !deletedIds.has(p.id))
    .map(p => customMap.get(p.id) || p);

  // Prepend newly added custom products that aren't in baseProducts
  const baseIds = new Set(baseProducts.map(p => p.id));
  const newCustom = customProducts.filter(p => !baseIds.has(p.id) && !deletedIds.has(p.id));

  return [...newCustom, ...mergedBase];
}

export const apiService = {
  // PRODUCTS
  async getProducts(): Promise<Product[]> {
    let baseProducts = INITIAL_PRODUCTS;
    try {
      const res = await fetch(`${API_BASE}/products`);
      if (res.ok) {
        const json = await res.json();
        if (json.data && json.data.length > 0) {
          baseProducts = json.data;
        }
      }
    } catch {
      // Backend not reached or proxying, fallback to local storage / INITIAL_PRODUCTS
      const cached = getLocal<Product[]>(LS_KEYS.PRODUCTS, INITIAL_PRODUCTS);
      baseProducts = cached;
    }

    const merged = mergeWithLocalOverrides(baseProducts);
    setLocal(LS_KEYS.PRODUCTS, merged);
    return merged;
  },

  async getProductById(id: string): Promise<Product | null> {
    const customProducts = getLocal<Product[]>(LS_KEYS.CUSTOM_PRODUCTS, []);
    const customMatch = customProducts.find(p => p.id === id);
    if (customMatch) return customMatch;

    try {
      const res = await fetch(`${API_BASE}/products/${id}`);
      if (res.ok) {
        const json = await res.json();
        return json.data;
      }
    } catch {
      // fallback
    }
    const products = await this.getProducts();
    return products.find(p => p.id === id) || null;
  },

  async addProduct(product: Partial<Product>): Promise<Product> {
    const newProduct: Product = {
      ...product,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString(),
      rating: 4.8,
      ratingCount: 1,
      reviewCount: 0,
      sizes: product.sizes && product.sizes.length > 0 ? product.sizes : ['Free Size'],
      colors: product.colors && product.colors.length > 0 ? product.colors : [{ name: 'Classic Gold', hex: '#D4AF37' }],
      images: product.images && product.images.length > 0 ? product.images : [
        '/watches/ebel-25mm-silver.jpg'
      ],
      specifications: product.specifications || {},
    } as Product;

    // Persist to custom products overlay + cache so refreshes never lose it
    const custom = getLocal<Product[]>(LS_KEYS.CUSTOM_PRODUCTS, []);
    setLocal(LS_KEYS.CUSTOM_PRODUCTS, [newProduct, ...custom]);

    const deletedIds = getLocal<string[]>(LS_KEYS.DELETED_PRODUCT_IDS, []);
    if (deletedIds.includes(newProduct.id)) {
      setLocal(LS_KEYS.DELETED_PRODUCT_IDS, deletedIds.filter(d => d !== newProduct.id));
    }

    const current = getLocal<Product[]>(LS_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    setLocal(LS_KEYS.PRODUCTS, [newProduct, ...current]);

    try {
      const res = await fetch(`${API_BASE}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
      });
      if (res.ok) {
        const json = await res.json();
        return json.data || newProduct;
      }
    } catch {
      // fallback to local cache already saved
    }

    return newProduct;
  },

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product> {
    const current = getLocal<Product[]>(LS_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    const index = current.findIndex(p => p.id === id);
    let updatedLocal: Product | null = null;
    if (index !== -1) {
      updatedLocal = { ...current[index], ...updates };
      current[index] = updatedLocal;
      setLocal(LS_KEYS.PRODUCTS, current);

      // Persist edit in custom products overlay
      const custom = getLocal<Product[]>(LS_KEYS.CUSTOM_PRODUCTS, []);
      const customIdx = custom.findIndex(p => p.id === id);
      if (customIdx !== -1) {
        custom[customIdx] = updatedLocal;
      } else {
        custom.unshift(updatedLocal);
      }
      setLocal(LS_KEYS.CUSTOM_PRODUCTS, custom);
    }

    try {
      const res = await fetch(`${API_BASE}/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (res.ok) {
        const json = await res.json();
        return json.data || updatedLocal!;
      }
    } catch {
      // fallback
    }

    if (updatedLocal) return updatedLocal;
    throw new Error('Product not found');
  },

  async deleteProduct(id: string): Promise<boolean> {
    // 1. Always purge from local storage cache & record deletion so refreshes keep it deleted
    try {
      let current = getLocal<Product[]>(LS_KEYS.PRODUCTS, INITIAL_PRODUCTS);
      current = current.filter(p => p.id !== id);
      setLocal(LS_KEYS.PRODUCTS, current);

      const custom = getLocal<Product[]>(LS_KEYS.CUSTOM_PRODUCTS, []);
      setLocal(LS_KEYS.CUSTOM_PRODUCTS, custom.filter(p => p.id !== id));

      const deletedIds = getLocal<string[]>(LS_KEYS.DELETED_PRODUCT_IDS, []);
      if (!deletedIds.includes(id)) {
        setLocal(LS_KEYS.DELETED_PRODUCT_IDS, [...deletedIds, id]);
      }
    } catch (e) {
      console.warn('Failed to update local products cache:', e);
    }

    // 2. Call backend DELETE endpoint
    try {
      const res = await fetch(`${API_BASE}/products/${id}`, { method: 'DELETE' });
      if (res.ok) return true;
    } catch (err) {
      console.warn('Backend DELETE /api/products/:id failed, fallback to local storage:', err);
    }

    return true;
  },

  async updateProductStock(id: string, stock: number): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE}/products/${id}/stock`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stock })
      });
      if (res.ok) return true;
    } catch {
      // fallback
    }
    const current = getLocal<Product[]>(LS_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    const prod = current.find(p => p.id === id);
    if (prod) {
      prod.stock = stock;
      setLocal(LS_KEYS.PRODUCTS, current);
      return true;
    }
    return false;
  },

  // ORDERS
  async getOrders(): Promise<Order[]> {
    try {
      const res = await fetch(`${API_BASE}/orders`);
      if (res.ok) {
        const json = await res.json();
        if (json.data) {
          setLocal(LS_KEYS.ORDERS, json.data);
          return json.data;
        }
      }
    } catch {
      // fallback
    }
    return getLocal<Order[]>(LS_KEYS.ORDERS, []);
  },

  async createOrder(orderData: Partial<Order>): Promise<Order> {
    const id = `VEL-${Math.floor(100000 + Math.random() * 900000)}`;
    const trackingNumber = `BLUEDART-${Math.floor(100000000 + Math.random() * 900000000)}`;
    const newOrder: Order = {
      ...orderData,
      id,
      trackingNumber,
      courierPartner: 'BlueDart Luxury Express',
      orderDate: new Date().toISOString(),
      orderStatus: 'Placed',
      estimatedDelivery: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }),
      trackingEvents: [
        {
          status: 'Placed',
          title: 'Order Confirmed & Payment Verified',
          location: 'Velmira Fulfillment Center, Mumbai',
          timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
          done: true
        },
        {
          status: 'Processing',
          title: 'Quality Inspected & Luxury Packaging',
          location: 'Velmira Hub, Mumbai',
          timestamp: 'Expected within 12 Hours',
          done: false
        },
        {
          status: 'Shipped',
          title: 'Dispatched with BlueDart Luxury Express',
          location: 'Transit Air Hub',
          timestamp: 'Expected within 24 Hours',
          done: false
        },
        {
          status: 'Delivered',
          title: 'Doorstep Handover',
          location: orderData.shippingAddress ? `${orderData.shippingAddress.city}, ${orderData.shippingAddress.state}` : 'Destination',
          timestamp: 'Expected within 3-4 Days',
          done: false
        }
      ]
    } as Order;

    try {
      const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOrder)
      });
      if (res.ok) {
        const json = await res.json();
        return json.data;
      }
    } catch {
      // fallback
    }

    // Deduct stock in local cache
    const products = getLocal<Product[]>(LS_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    newOrder.items.forEach(item => {
      const prod = products.find(p => p.id === item.productId);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.quantity);
      }
    });
    setLocal(LS_KEYS.PRODUCTS, products);

    const currentOrders = getLocal<Order[]>(LS_KEYS.ORDERS, []);
    const updated = [newOrder, ...currentOrders];
    setLocal(LS_KEYS.ORDERS, updated);
    return newOrder;
  },

  async updateOrderStatus(id: string, status: Order['orderStatus']): Promise<Order> {
    try {
      const res = await fetch(`${API_BASE}/orders/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        const json = await res.json();
        return json.data;
      }
    } catch {
      // fallback
    }

    const currentOrders = getLocal<Order[]>(LS_KEYS.ORDERS, []);
    const order = currentOrders.find(o => o.id === id);
    if (order) {
      order.orderStatus = status;
      const statusOrder = ['Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
      const currentIdx = statusOrder.indexOf(status);
      if (currentIdx !== -1 && order.trackingEvents) {
        order.trackingEvents.forEach((evt, idx) => {
          evt.done = idx <= currentIdx;
        });
      }
      setLocal(LS_KEYS.ORDERS, currentOrders);
      return order;
    }
    throw new Error('Order not found');
  },

  async requestReturn(id: string, reason: string): Promise<Order> {
    try {
      const res = await fetch(`${API_BASE}/orders/${id}/return`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason })
      });
      if (res.ok) {
        const json = await res.json();
        return json.data;
      }
    } catch {
      // fallback
    }

    const currentOrders = getLocal<Order[]>(LS_KEYS.ORDERS, []);
    const order = currentOrders.find(o => o.id === id);
    if (order) {
      order.returnRequested = true;
      order.returnStatus = 'requested';
      order.returnReason = reason;
      setLocal(LS_KEYS.ORDERS, currentOrders);
      return order;
    }
    throw new Error('Order not found');
  },

  // COUPONS
  async getCoupons(): Promise<Coupon[]> {
    try {
      const res = await fetch(`${API_BASE}/coupons`);
      if (res.ok) {
        const json = await res.json();
        return json.data;
      }
    } catch {
      // fallback
    }
    return getLocal<Coupon[]>(LS_KEYS.COUPONS, INITIAL_COUPONS);
  },

  async validateCoupon(code: string, orderValue: number): Promise<{ valid: boolean; discount: number; message: string }> {
    const coupons = await this.getCoupons();
    const coupon = coupons.find(c => c.code.toUpperCase() === code.toUpperCase().trim());

    if (!coupon) {
      return { valid: false, discount: 0, message: 'Invalid coupon code' };
    }

    if (orderValue < coupon.minOrderValue) {
      return {
        valid: false,
        discount: 0,
        message: `Min order value for ${coupon.code} is ₹${coupon.minOrderValue.toLocaleString('en-IN')}`
      };
    }

    let discount = 0;
    if (coupon.discountType === 'flat') {
      discount = coupon.value;
    } else {
      discount = Math.round((orderValue * coupon.value) / 100);
      if (coupon.maxDiscount && discount > coupon.maxDiscount) {
        discount = coupon.maxDiscount;
      }
    }

    return {
      valid: true,
      discount,
      message: `Coupon ${coupon.code} applied! Saved ₹${discount.toLocaleString('en-IN')}`
    };
  },

  // REVIEWS
  async getReviews(productId?: string): Promise<Review[]> {
    const reviews = getLocal<Review[]>(LS_KEYS.REVIEWS, INITIAL_REVIEWS);
    if (productId) {
      return reviews.filter(r => r.productId === productId);
    }
    return reviews;
  },

  async addReview(reviewData: Omit<Review, 'id' | 'createdAt' | 'helpfulCount'>): Promise<Review> {
    const newReview: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      helpfulCount: 0,
      createdAt: new Date().toISOString()
    };
    const reviews = getLocal<Review[]>(LS_KEYS.REVIEWS, INITIAL_REVIEWS);
    const updated = [newReview, ...reviews];
    setLocal(LS_KEYS.REVIEWS, updated);
    return newReview;
  }
};
