<template>
  <div class="app">
    <Header />

    <main class="main-content">
      <Hero />
      <ProductsSection @open-order="openOrderModal" />
    </main>

    <Footer />

    <OrderModal
      :is-open="isOrderModalOpen"
      :product="selectedProduct"
      @close="closeOrderModal"
    />
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types'

const isOrderModalOpen = ref(false)
const selectedProduct = ref<Product | null>(null)

const openOrderModal = (product: Product) => {
  selectedProduct.value = product
  isOrderModalOpen.value = true
}

const closeOrderModal = () => {
  isOrderModalOpen.value = false
  setTimeout(() => {
    selectedProduct.value = null
  }, 300)
}
</script>

<style>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}
</style>
