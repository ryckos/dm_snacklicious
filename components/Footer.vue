<template>
  <footer id="contact" class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <img
            src="/logodmsnack_(1).png"
            alt="Dm Snack'licious"
            class="footer-logo"
          />
          <p class="footer-tagline">
            Des gourmandises artisanales préparées avec amour
          </p>
        </div>

        <div class="footer-section">
          <h3 class="footer-title">Contact</h3>
          <div class="contact-links">
            <a href="tel:+22893884646" class="contact-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <span>+228 93 88 46 46</span>
            </a>
          </div>
        </div>

        <div class="footer-section">
          <h3 class="footer-title">Horaires</h3>
          <p class="footer-text">
            Commandes tous les jours<br />
            Livraison rapide
          </p>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="copyright">
          &copy; {{ currentYear }} Dm Snack'licious. Tous droits réservés.
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.footer {
  background: var(--color-primary);
  color: white;
  padding: var(--spacing-2xl) 0 var(--spacing-lg);
}

.footer-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-xl);
  margin-bottom: var(--spacing-xl);
}

.footer-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.footer-logo {
  height: 60px;
  width: auto;
  margin-bottom: var(--spacing-sm);
}

.footer-tagline,
.footer-text {
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
}

.footer-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: var(--spacing-xs);
}

.contact-links {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.contact-link {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  color: white;
  transition: color var(--transition-fast);
}

.contact-link:hover {
  color: var(--color-secondary);
}

.footer-bottom {
  padding-top: var(--spacing-lg);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
}

.copyright {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.875rem;
}

@media (min-width: 768px) {
  .footer-content {
    grid-template-columns: 2fr 1fr 1fr;
  }
}
</style>
