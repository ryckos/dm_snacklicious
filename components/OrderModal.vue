<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="modal-overlay" @click.self="close">
        <div class="modal-container">
          <div class="modal-header">
            <h2 class="modal-title">
              <span class="icon">🛒</span>
              Passer commande
            </h2>
            <button @click="close" class="close-button">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <div class="modal-body">
            <div v-if="product" class="product-summary">
              <div class="summary-content">
                <h3 class="summary-title">{{ product.name }}</h3>
                <p class="summary-price">{{ formatPrice(product.price) }} FCFA</p>
              </div>
            </div>

            <form @submit.prevent="submitOrder" class="order-form">
              <div class="form-group">
                <label for="phone" class="form-label">
                  Numéro de téléphone *
                </label>
                <div class="input-wrapper">
                  <svg class="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  <input
                    id="phone"
                    v-model="phoneNumber"
                    type="tel"
                    placeholder="+228 93 88 46 46"
                    required
                    class="form-input"
                    :disabled="submitting"
                  />
                </div>
              </div>

              <div class="form-group">
                <label for="quantity" class="form-label">
                  Quantité
                </label>
                <div class="quantity-selector">
                  <button
                    type="button"
                    @click="decrementQuantity"
                    class="quantity-button"
                    :disabled="quantity <= 1 || submitting"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M5 12h14"/>
                    </svg>
                  </button>
                  <input
                    id="quantity"
                    v-model.number="quantity"
                    type="number"
                    min="1"
                    class="quantity-input"
                    :disabled="submitting"
                  />
                  <button
                    type="button"
                    @click="incrementQuantity"
                    class="quantity-button"
                    :disabled="submitting"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M12 5v14M5 12h14"/>
                    </svg>
                  </button>
                </div>
              </div>

              <div class="form-group">
                <label for="notes" class="form-label">
                  Notes (optionnel)
                </label>
                <textarea
                  id="notes"
                  v-model="notes"
                  placeholder="Précisions sur votre commande..."
                  rows="3"
                  class="form-textarea"
                  :disabled="submitting"
                ></textarea>
              </div>

              <div class="order-total">
                <span class="total-label">Total</span>
                <span class="total-amount">{{ formatPrice(totalAmount) }} FCFA</span>
              </div>

              <div v-if="errorMessage" class="error-message">
                {{ errorMessage }}
              </div>

              <div v-if="successMessage" class="success-message">
                {{ successMessage }}
              </div>

              <button
                type="submit"
                class="btn btn-primary btn-submit"
                :disabled="submitting || !phoneNumber"
              >
                <span v-if="!submitting">Confirmer la commande</span>
                <span v-else>Envoi en cours...</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import type { Product } from '~/types'

const props = defineProps<{
  isOpen: boolean
  product: Product | null
}>()

const emit = defineEmits<{
  close: []
}>()

const supabase = useSupabase()
const phoneNumber = ref('')
const quantity = ref(1)
const notes = ref('')
const submitting = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const totalAmount = computed(() => {
  return props.product ? props.product.price * quantity.value : 0
})

const formatPrice = (price: number) => {
  return price.toLocaleString('fr-FR')
}

const incrementQuantity = () => {
  quantity.value++
}

const decrementQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const close = () => {
  if (!submitting.value) {
    emit('close')
  }
}

const resetForm = () => {
  phoneNumber.value = ''
  quantity.value = 1
  notes.value = ''
  errorMessage.value = ''
  successMessage.value = ''
}

const submitOrder = async () => {
  if (!props.product || !phoneNumber.value) return

  try {
    submitting.value = true
    errorMessage.value = ''
    successMessage.value = ''

    const orderData = {
      phone_number: phoneNumber.value,
      product_id: props.product.id,
      product_name: props.product.name,
      product_price: props.product.price,
      quantity: quantity.value,
      total_amount: totalAmount.value,
      notes: notes.value || null,
      status: 'pending'
    }

    const { error } = await supabase
      .from('orders')
      .insert([orderData])

    if (error) throw error

    successMessage.value = 'Commande enregistrée avec succès! Nous vous contacterons bientôt.'

    setTimeout(() => {
      resetForm()
      emit('close')
    }, 2000)
  } catch (e: any) {
    errorMessage.value = 'Une erreur est survenue. Veuillez réessayer.'
    console.error('Error submitting order:', e)
  } finally {
    submitting.value = false
  }
}

watch(() => props.isOpen, (newValue) => {
  if (newValue) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
    resetForm()
  }
})

onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: var(--spacing-md);
  overflow-y: auto;
}

.modal-container {
  background: white;
  border-radius: var(--radius-lg);
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: var(--shadow-xl);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-lg);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  background: white;
  z-index: 1;
}

.modal-title {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: 1.5rem;
  color: var(--color-primary);
}

.icon {
  font-size: 1.75rem;
}

.close-button {
  padding: 0.5rem;
  color: var(--color-text-light);
  transition: color var(--transition-fast);
  border-radius: var(--radius-sm);
}

.close-button:hover {
  color: var(--color-primary);
  background: var(--color-surface);
}

.modal-body {
  padding: var(--spacing-lg);
}

.product-summary {
  background: var(--color-surface);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-lg);
}

.summary-title {
  font-size: 1.125rem;
  color: var(--color-primary);
  margin-bottom: var(--spacing-xs);
}

.summary-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-secondary);
}

.order-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.form-label {
  font-weight: 500;
  color: var(--color-text);
  font-size: 0.9375rem;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: var(--spacing-sm);
  color: var(--color-text-light);
}

.form-input,
.form-textarea {
  width: 100%;
  padding: 0.875rem;
  padding-left: 2.75rem;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  font-family: inherit;
  font-size: 1rem;
  transition: all var(--transition-fast);
  background: white;
}

.form-textarea {
  padding-left: var(--spacing-sm);
  resize: vertical;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--color-secondary);
  box-shadow: 0 0 0 3px rgba(217, 126, 69, 0.1);
}

.form-input:disabled,
.form-textarea:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.quantity-selector {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.quantity-button {
  padding: 0.75rem;
  background: var(--color-surface);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-primary);
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
}

.quantity-button:hover:not(:disabled) {
  background: var(--color-secondary);
  border-color: var(--color-secondary);
  color: white;
}

.quantity-button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.quantity-input {
  width: 80px;
  padding: 0.875rem;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  text-align: center;
  font-size: 1.125rem;
  font-weight: 600;
}

.order-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md);
  background: var(--color-surface);
  border-radius: var(--radius-md);
  margin-top: var(--spacing-sm);
}

.total-label {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-text);
}

.total-amount {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-secondary);
}

.error-message,
.success-message {
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  font-size: 0.9375rem;
}

.error-message {
  background: #FEE;
  color: #C33;
  border: 1px solid #FCC;
}

.success-message {
  background: #EFE;
  color: #383;
  border: 1px solid #CFC;
}

.btn-submit {
  width: 100%;
  padding: 1rem;
  font-size: 1.0625rem;
  margin-top: var(--spacing-sm);
}

.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-submit:disabled:hover {
  transform: none;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity var(--transition-base);
}

.modal-enter-active .modal-container,
.modal-leave-active .modal-container {
  transition: transform var(--transition-base);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-container,
.modal-leave-to .modal-container {
  transform: scale(0.9);
}
</style>
