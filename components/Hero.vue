<template>
  <section class="hero">
    <div class="hero-background">
      <div class="hero-pattern"></div>
    </div>

    <div class="container">
      <div class="hero-content">
        <div class="hero-text">
          <h1 class="hero-title animate-fade-in">
            Des Cookies & Verrines
            <span class="highlight">Irrésistibles</span>
          </h1>
          <p class="hero-description animate-fade-in" style="animation-delay: 0.2s">
            Découvrez nos créations artisanales préparées avec amour.
            Chaque bouchée est une explosion de saveurs qui ravira vos papilles.
          </p>
          <div class="hero-cta animate-fade-in" style="animation-delay: 0.4s">
            <a href="#produits" class="btn btn-primary btn-large">
              <span>Découvrir nos produits</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="tel:+22893884646" class="btn btn-secondary btn-large">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <span>+228 93 88 46 46</span>
            </a>
          </div>
        </div>

        <div class="hero-image animate-scale-in" style="animation-delay: 0.3s">
          <div class="image-decoration image-decoration-1"></div>
          <div class="image-decoration image-decoration-2"></div>
          <img
            src="/affiche_2.jpeg"
            alt="Packs de cookies artisanaux"
            class="featured-image"
          />
        </div>
      </div>
    </div>

    <div class="hero-features">
      <div class="container">
        <div class="features-grid">
          <div class="feature-item animate-slide-in" style="animation-delay: 0.5s">
            <div class="feature-icon">🍪</div>
            <h3>Fait Maison</h3>
            <p>Préparé avec des ingrédients de qualité</p>
          </div>
          <div class="feature-item animate-slide-in" style="animation-delay: 0.6s">
            <div class="feature-icon">⚡</div>
            <h3>Livraison Rapide</h3>
            <p>Commandez et recevez rapidement</p>
          </div>
          <div class="feature-item animate-slide-in" style="animation-delay: 0.7s">
            <div class="feature-icon">💝</div>
            <h3>Packs Gourmands</h3>
            <p>Des offres spéciales pour tous les goûts</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding-top: 120px;
  padding-bottom: var(--spacing-2xl);
  overflow: hidden;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #FFF8F5 0%, #FFFFFF 100%);
  z-index: -1;
}

.hero-pattern {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0.03;
  background-image: radial-gradient(circle, var(--color-primary) 1px, transparent 1px);
  background-size: 30px 30px;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-xl);
  align-items: center;
  margin-bottom: var(--spacing-2xl);
}

.hero-text {
  text-align: center;
}

.hero-title {
  margin-bottom: var(--spacing-md);
  color: var(--color-primary);
}

.highlight {
  display: block;
  background: linear-gradient(135deg, var(--color-secondary) 0%, var(--color-accent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-description {
  font-size: 1.125rem;
  color: var(--color-text-light);
  max-width: 600px;
  margin: 0 auto var(--spacing-lg);
  line-height: 1.7;
}

.hero-cta {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  align-items: center;
}

.btn-large {
  padding: 1rem 2rem;
  font-size: 1.0625rem;
  width: 100%;
  max-width: 300px;
}

.hero-image {
  position: relative;
  max-width: 500px;
  margin: 0 auto;
}

.featured-image {
  width: 100%;
  height: auto;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  position: relative;
  z-index: 1;
}

.image-decoration {
  position: absolute;
  border-radius: var(--radius-lg);
  z-index: 0;
}

.image-decoration-1 {
  top: -10px;
  left: -10px;
  right: 10px;
  bottom: 10px;
  background: linear-gradient(135deg, var(--color-secondary), var(--color-accent));
  opacity: 0.2;
}

.image-decoration-2 {
  top: 10px;
  left: 10px;
  right: -10px;
  bottom: -10px;
  background: var(--color-primary);
  opacity: 0.1;
}

.hero-features {
  padding: var(--spacing-xl) 0;
}

.features-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-lg);
}

.feature-item {
  text-align: center;
  padding: var(--spacing-lg);
  background: white;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-base);
}

.feature-item:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-md);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: var(--spacing-sm);
}

.feature-item h3 {
  font-size: 1.25rem;
  margin-bottom: var(--spacing-xs);
  color: var(--color-primary);
}

.feature-item p {
  color: var(--color-text-light);
  font-size: 0.9375rem;
}

@media (min-width: 640px) {
  .hero-cta {
    flex-direction: row;
    justify-content: center;
  }

  .btn-large {
    width: auto;
  }

  .features-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 768px) {
  .hero {
    padding-top: 140px;
  }

  .hero-content {
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-2xl);
  }

  .hero-text {
    text-align: left;
  }

  .hero-description {
    margin-left: 0;
  }

  .hero-cta {
    justify-content: flex-start;
  }
}

@media (min-width: 1024px) {
  .hero {
    padding-top: 160px;
  }

  .hero-description {
    font-size: 1.25rem;
  }
}
</style>
