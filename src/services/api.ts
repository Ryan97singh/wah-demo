import { Product, Category, Cart, User, Order } from "../types";

// Base API configuration
const API_BASE_URL = "https://your-shopify-store.myshopify.com";
const API_VERSION = "2024-01";

// API endpoints
const ENDPOINTS = {
  products: "/admin/api/products.json",
  categories: "/admin/api/custom_collections.json",
  cart: "/admin/api/orders.json",
  users: "/admin/api/customers.json",
};

// Headers for API requests
const getHeaders = (accessToken?: string) => ({
  "Content-Type": "application/json",
  "X-Shopify-Access-Token": accessToken || "",
});

// Generic API request function
const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: getHeaders(),
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("API request error:", error);
    throw error;
  }
};

// Product API functions
export const productAPI = {
  // Get all products
  getProducts: async (): Promise<Product[]> => {
    const response = await apiRequest<{ products: any[] }>(ENDPOINTS.products);
    return response.products.map(transformProduct);
  },

  // Get product by ID
  getProduct: async (id: string): Promise<Product> => {
    const response = await apiRequest<{ product: any }>(
      `/admin/api/products/${id}.json`
    );
    return transformProduct(response.product);
  },

  // Search products
  searchProducts: async (query: string): Promise<Product[]> => {
    const response = await apiRequest<{ products: any[] }>(
      `${ENDPOINTS.products}?title=${encodeURIComponent(query)}`
    );
    return response.products.map(transformProduct);
  },

  // Get products by category
  getProductsByCategory: async (categoryId: string): Promise<Product[]> => {
    const response = await apiRequest<{ products: any[] }>(
      `${ENDPOINTS.products}?collection_id=${categoryId}`
    );
    return response.products.map(transformProduct);
  },
};

// Category API functions
export const categoryAPI = {
  // Get all categories
  getCategories: async (): Promise<Category[]> => {
    const response = await apiRequest<{ custom_collections: any[] }>(
      ENDPOINTS.categories
    );
    return response.custom_collections.map(transformCategory);
  },

  // Get category by ID
  getCategory: async (id: string): Promise<Category> => {
    const response = await apiRequest<{ custom_collection: any }>(
      `/admin/api/custom_collections/${id}.json`
    );
    return transformCategory(response.custom_collection);
  },
};

// Cart API functions
export const cartAPI = {
  // Create cart
  createCart: async (): Promise<Cart> => {
    // This would typically use Shopify's Storefront API for cart management
    throw new Error("Cart API not implemented yet");
  },

  // Add item to cart
  addToCart: async (
    cartId: string,
    productId: string,
    quantity: number
  ): Promise<Cart> => {
    throw new Error("Cart API not implemented yet");
  },

  // Update cart item
  updateCartItem: async (
    cartId: string,
    itemId: string,
    quantity: number
  ): Promise<Cart> => {
    throw new Error("Cart API not implemented yet");
  },

  // Remove item from cart
  removeFromCart: async (cartId: string, itemId: string): Promise<Cart> => {
    throw new Error("Cart API not implemented yet");
  },
};

// User API functions
export const userAPI = {
  // Get user profile
  getUser: async (userId: string): Promise<User> => {
    const response = await apiRequest<{ customer: any }>(
      `/admin/api/customers/${userId}.json`
    );
    return transformUser(response.customer);
  },

  // Update user profile
  updateUser: async (
    userId: string,
    userData: Partial<User>
  ): Promise<User> => {
    const response = await apiRequest<{ customer: any }>(
      `/admin/api/customers/${userId}.json`,
      {
        method: "PUT",
        body: JSON.stringify({ customer: userData }),
      }
    );
    return transformUser(response.customer);
  },
};

// Order API functions
export const orderAPI = {
  // Get user orders
  getUserOrders: async (userId: string): Promise<Order[]> => {
    const response = await apiRequest<{ orders: any[] }>(
      `${ENDPOINTS.cart}?customer_id=${userId}`
    );
    return response.orders.map(transformOrder);
  },

  // Get order by ID
  getOrder: async (orderId: string): Promise<Order> => {
    const response = await apiRequest<{ order: any }>(
      `/admin/api/orders/${orderId}.json`
    );
    return transformOrder(response.order);
  },
};

// Data transformation functions
const transformProduct = (shopifyProduct: any): Product => ({
  id: shopifyProduct.id.toString(),
  title: shopifyProduct.title,
  description: shopifyProduct.body_html || "",
  price: parseFloat(shopifyProduct.variants[0]?.price || "0"),
  compareAtPrice: shopifyProduct.variants[0]?.compare_at_price
    ? parseFloat(shopifyProduct.variants[0].compare_at_price)
    : undefined,
  images: shopifyProduct.images?.map((img: any) => img.src) || [],
  variants:
    shopifyProduct.variants?.map((variant: any) => ({
      id: variant.id.toString(),
      title: variant.title,
      price: parseFloat(variant.price || "0"),
      compareAtPrice: variant.compare_at_price
        ? parseFloat(variant.compare_at_price)
        : undefined,
      available: variant.inventory_quantity > 0,
      option1: variant.option1,
      option2: variant.option2,
      option3: variant.option3,
    })) || [],
  tags: shopifyProduct.tags?.split(",").map((tag: string) => tag.trim()) || [],
  category: shopifyProduct.product_type || "",
  inStock: shopifyProduct.variants[0]?.inventory_quantity > 0,
  rating: undefined, // Would need to implement review system
  reviewCount: undefined,
});

const transformCategory = (shopifyCollection: any): Category => ({
  id: shopifyCollection.id.toString(),
  title: shopifyCollection.title,
  handle: shopifyCollection.handle,
  image: shopifyCollection.image?.src,
  productCount: shopifyCollection.products_count || 0,
});

const transformUser = (shopifyCustomer: any): User => ({
  id: shopifyCustomer.id.toString(),
  email: shopifyCustomer.email,
  firstName: shopifyCustomer.first_name,
  lastName: shopifyCustomer.last_name,
  phone: shopifyCustomer.phone,
  addresses:
    shopifyCustomer.addresses?.map((addr: any) => ({
      id: addr.id.toString(),
      firstName: addr.first_name,
      lastName: addr.last_name,
      address1: addr.address1,
      address2: addr.address2,
      city: addr.city,
      province: addr.province,
      country: addr.country,
      zip: addr.zip,
      phone: addr.phone,
      isDefault: addr.default,
    })) || [],
});

const transformOrder = (shopifyOrder: any): Order => ({
  id: shopifyOrder.id.toString(),
  orderNumber: shopifyOrder.order_number.toString(),
  status: mapOrderStatus(shopifyOrder.fulfillment_status),
  items:
    shopifyOrder.line_items?.map((item: any) => ({
      product: {
        id: item.product_id.toString(),
        title: item.title,
        description: "",
        price: parseFloat(item.price),
        images: [],
        variants: [],
        tags: [],
        category: "",
        inStock: true,
      },
      variant: {
        id: item.variant_id.toString(),
        title: item.variant_title || "Default",
        price: parseFloat(item.price),
        available: true,
      },
      quantity: item.quantity,
    })) || [],
  subtotal: parseFloat(shopifyOrder.subtotal_price || "0"),
  tax: parseFloat(shopifyOrder.total_tax || "0"),
  shipping: parseFloat(
    shopifyOrder.total_shipping_price_set?.shop_money?.amount || "0"
  ),
  total: parseFloat(shopifyOrder.total_price || "0"),
  createdAt: new Date(shopifyOrder.created_at),
  updatedAt: new Date(shopifyOrder.updated_at),
});

const mapOrderStatus = (fulfillmentStatus: string): Order["status"] => {
  switch (fulfillmentStatus) {
    case "fulfilled":
      return "delivered";
    case "partial":
      return "shipped";
    case "unfulfilled":
      return "pending";
    default:
      return "pending";
  }
};

export default {
  productAPI,
  categoryAPI,
  cartAPI,
  userAPI,
  orderAPI,
};
