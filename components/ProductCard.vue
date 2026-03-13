<template>
  <div class="product-card">
    <div class="product-image-container">
      <img
        :src="product.image_url || '/affiche_1.jpeg'"
        :alt="product.name"
        class="product-image"
      />
      <div v-if="product.category === 'pack'" class="product-badge">
        Pack
      </div>
    </div>

    <div class="product-content">
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-description">{{ product.description }}</p>

      <div class="product-footer">
        <div class="product-price">
          <span class="price-amount">{{ formatPrice(product.price) }}</span>
          <span class="price-currency">FCFA</span>
        </div>

        <button
          @click="$emit('order', product)"
          class="btn btn-primary btn-order"
          :disabled="!product.is_available"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="9" cy="21" r="1"/>
            <circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          <span>{{ product.is_available ? 'Commander' : 'Indisponible' }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types'

defineProps<{
  product: Product
}>()

defineEmits<{
  order: [product: Product]
}>()

const formatPrice = (price: number) => {
  return price.toLocaleString('fr-FR')
}
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-base);
  display: flex;
  flex-direction: column;
  height: 100%;
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-lg);
}

.product-image-container {
  position: relative;
  width: 100%;
  padding-top: 75%;
  overflow: hidden;
  background: var(--color-surface);
}

.product-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.product-card:hover .product-image {
  transform: scale(1.1);
}

.product-badge {
  position: absolute;
  top: var(--spacing-sm);
  right: var(--spacing-sm);
  background: linear-gradient(135deg, var(--color-secondary), var(--color-accent));
  color: white;
  padding: 0.375rem 0.875rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: var(--shadow-md);
}

.product-content {
  padding: var(--spacing-md);
  display: flex;
  flex-direction: column;
  flex: 1;
}

.product-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: var(--spacing-xs);
}

.product-description {
  color: var(--color-text-light);
  font-size: 0.9375rem;
  line-height: 1.6;
  margin-bottom: var(--spacing-md);
  flex: 1;
}

.product-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-sm);
  margin-top: auto;
}

.product-price {
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
}

.price-amount {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-secondary);
}

.price-currency {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-light);
}

.btn-order {
  padding: 0.625rem 1.25rem;
  font-size: 0.9375rem;
  white-space: nowrap;
}

.btn-order:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-order:disabled:hover {
  transform: none;
}

@media (min-width: 768px) {
  .product-content {
    padding: var(--spacing-lg);
  }

  .product-name {
    font-size: 1.375rem;
  }

  .product-description {
    font-size: 1rem;
  }
}
</style>
