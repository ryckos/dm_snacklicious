export interface Product {
  id: string
  name: string
  description: string
  category: 'cookie' | 'verine' | 'pack'
  price: number
  image_url?: string
  is_available: boolean
  display_order: number
  created_at: string
}

export interface Order {
  id?: string
  phone_number: string
  product_id: string
  product_name: string
  product_price: number
  quantity: number
  total_amount: number
  status?: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  notes?: string
  created_at?: string
}

export interface OrderFormData {
  product: Product
  quantity: number
  phone_number: string
  notes?: string
}
