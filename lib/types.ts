export interface Product {
  _id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  stock: number
  createdAt: Date
}

export interface CartItem {
  productId: string
  quantity: number
  price: number
}

export interface Order {
  _id: string
  userId: string
  items: CartItem[]
  total: number
  status: "pending" | "completed" | "cancelled"
  createdAt: Date
  shippingAddress: {
    name: string
    email: string
    address: string
    city: string
    zipCode: string
  }
}
