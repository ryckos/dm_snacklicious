<template>
  <section id="produits" class="products-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Nos Délices</h2>
        <p class="section-subtitle">
          Découvrez notre sélection de cookies et verrines préparés avec passion
        </p>
      </div>

      <div class="category-tabs">
        <button
          v-for="cat in categories"
          :key="cat.value"
          @click="activeCategory = cat.value"
          class="category-tab"
          :class="{ active: activeCategory === cat.value }"
        >
          <span class="tab-icon">{{ cat.icon }}</span>
          <span>{{ cat.label }}</span>
        </button>
      </div>

      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        <p>Chargement des produits...</p>
      </div>

      <div v-else-if="error" class="error">
        <p>{{ error }}</p>
      </div>

      <div v-else class="products-grid">
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
          @order="handleOrder"
          class="product-item"
        />
      </div>

      <div v-if="!loading && filteredProducts.length === 0" class="empty-state">
        <p>Aucun produit disponible dans cette catégorie</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Product } from '~/types'

const emit = defineEmits<{
  openOrder: [product: Product]
}>()

const supabase = useSupabase()
const products = ref<Product[]>([])
const loading = ref(true)
const error = ref<string | null>(null)
const activeCategory = ref<string>('all')

const categories = [
  { value: 'all', label: 'Tous', icon: '🍽️' },
  { value: 'cookie', label: 'Cookies', icon: '🍪' },
  { value: 'verine', label: 'Verrines', icon: '🥄' },
  { value: 'pack', label: 'Packs', icon: '📦' }
]

const filteredProducts = computed(() => {
  if (activeCategory.value === 'all') {
    return products.value
  }
  return products.value.filter(p => p.category === activeCategory.value)
})

const fetchProducts = async () => {
  try {
    loading.value = true
    const { data, error: fetchError } = await supabase
      .from('products')
      .select('*')
      .eq('is_available', true)
      .order('display_order', { ascending: true })

    if (fetchError) throw fetchError

    products.value = data || []
  } catch (e: any) {
    error.value = 'Impossible de charger les produits'
    console.error('Error fetching products:', e)
  } finally {
    loading.value = false
  }
}

const handleOrder = (product: Product) => {
  emit('openOrder', product)
}

onMounted(() => {
  fetchProducts()
})
</script>

<style scoped>
.products-section {
  padding: var(--spacing-2xl) 0;
  background: linear-gradient(180deg, #FFFFFF 0%, #FFF8F5 100%);
}

.section-header {
  text-align: center;
  margin-bottom: var(--spacing-xl);
}

.section-title {
  color: var(--color-primary);
  margin-bottom: var(--spacing-sm);
}

.section-subtitle {
  font-size: 1.125rem;
  color: var(--color-text-light);
  max-width: 600px;
  margin: 0 auto;
}

.category-tabs {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-xl);
  overflow-x: auto;
  padding-bottom: var(--spacing-xs);
  scrollbar-width: thin;
}

.category-tab {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-full);
  background: white;
  border: 2px solid var(--color-border);
  color: var(--color-text);
  font-weight: 500;
  transition: all var(--transition-base);
  white-space: nowrap;
  cursor: pointer;
}

.category-tab:hover {
  border-color: var(--color-secondary);
  color: var(--color-secondary);
  transform: translateY(-2px);
}

.category-tab.active {
  background: linear-gradient(135deg, var(--color-secondary), var(--color-accent));
  border-color: transparent;
  color: white;
  box-shadow: var(--shadow-md);
}

.tab-icon {
  font-size: 1.25rem;
}

.products-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-lg);
}

.product-item {
  opacity: 0;
  animation: fadeIn 0.5s ease forwards;
}

.product-item:nth-child(1) { animation-delay: 0.1s; }
.product-item:nth-child(2) { animation-delay: 0.2s; }
.product-item:nth-child(3) { animation-delay: 0.3s; }
.product-item:nth-child(4) { animation-delay: 0.4s; }
.product-item:nth-child(5) { animation-delay: 0.5s; }
.product-item:nth-child(6) { animation-delay: 0.6s; }

.loading,
.error,
.empty-state {
  text-align: center;
  padding: var(--spacing-2xl);
  color: var(--color-text-light);
}

.spinner {
  width: 50px;
  height: 50px;
  margin: 0 auto var(--spacing-md);
  border: 4px solid var(--color-border);
  border-top-color: var(--color-secondary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@media (min-width: 640px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .category-tabs {
    justify-content: center;
  }
}

@media (min-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
