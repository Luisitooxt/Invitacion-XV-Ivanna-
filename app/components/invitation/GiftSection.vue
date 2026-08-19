<template>
  <section class="gift-section">
    <div class="gift-glow glow-one"></div>
    <div class="gift-glow glow-two"></div>

    <div class="gift-content">
      <p
        v-motion
        :initial="{ opacity: 0, y: 22 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 800 } }"
        class="gift-label"
      >
        Con mucho cariño
      </p>

      <div
        v-motion
        :initial="{ opacity: 0, scaleX: 0 }"
        :visible-once="{ opacity: 1, scaleX: 1, transition: { duration: 800, delay: 150 } }"
        class="decorative-line"
      ></div>

      <h2
        v-motion
        :initial="{ opacity: 0, y: 24 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 850, delay: 250 } }"
        class="script-title gift-title"
      >
        Sugerencia de regalo
      </h2>

      <div
        v-motion
        :initial="{ opacity: 0, y: 30, scale: 0.96 }"
        :visible-once="{ opacity: 1, y: 0, scale: 1, transition: { duration: 900, delay: 350 } }"
        class="gift-card glass-card"
      >
        <span class="gift-symbol">✦</span>

        <p class="gift-message">
          Tu presencia es mi mejor regalo, pero si deseas obsequiarme
          algo, te compartimos algunas opciones.
        </p>

        <div class="gift-options">
          <div class="gift-option">
            <div class="gift-icon">♡</div>
            <div>
              <h3>Lluvia de sobres</h3>
              <p>Opción disponible para el día del evento.</p>
            </div>
          </div>

          <div class="gift-option muted-option">
            <div class="gift-icon">✧</div>
            <div>
              <h3>Mesa de regalos</h3>
              <p>Información pendiente por confirmar.</p>
            </div>
          </div>
        </div>

        <p class="gift-note">
          Esta sección podrá actualizarse cuando Ivanna confirme las opciones oficiales.
        </p>
      </div>
      <figure class="gift-photo"><img src="/images/ivanna/Ivanna04.webp" alt="Retrato alegre de Ivanna" loading="lazy" /></figure>
    </div>
  </section>
</template>

<style scoped>
.gift-section {
  position: relative;
  padding: 92px 24px;
  overflow: hidden;
  text-align: center;

  background:
    radial-gradient(circle at top left, rgba(4, 107, 85, 0.14), transparent 34%),
    radial-gradient(circle at bottom right, rgba(201, 164, 92, 0.18), transparent 38%),
    linear-gradient(180deg, #f7f3ec 0%, #fffdf7 100%);
}

.gift-content {
  position: relative;
  z-index: 3;
  max-width: 360px;
  margin: 0 auto;
}

.gift-label {
  margin: 0;
  color: var(--emerald);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.gift-title {
  margin: 28px 0 0;
  color: var(--emerald);
  font-size: clamp(3.1rem, 14vw, 4.7rem);
  line-height: 0.92;
  text-shadow: 0 12px 30px rgba(4, 107, 85, 0.14);
}

.gift-card {
  position: relative;
  margin: 42px auto 0;
  padding: 42px 24px;
  overflow: hidden;
}

.gift-card::before {
  content: "";
  position: absolute;
  inset: 14px;
  border: 1px solid rgba(201, 164, 92, 0.28);
  border-radius: 24px;
  pointer-events: none;
}

.gift-card::after {
  content: "";
  position: absolute;
  top: 0;
  left: 50%;
  width: 42%;
  height: 4px;
  transform: translateX(-50%);
  border-radius: 999px;
  background: linear-gradient(90deg, transparent, var(--gold), var(--emerald), var(--gold), transparent);
}

.gift-symbol {
  position: relative;
  z-index: 2;
  display: inline-flex;
  width: 58px;
  height: 58px;
  margin: 0 auto 24px;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  color: var(--gold);
  border: 1px solid rgba(201, 164, 92, 0.46);
  background:
    radial-gradient(circle at top, rgba(255, 253, 247, 0.96), rgba(243, 230, 200, 0.72));
  box-shadow: 0 16px 34px rgba(201, 164, 92, 0.18);
  font-size: 1.4rem;
}

.gift-message {
  position: relative;
  z-index: 2;
  margin: 0 auto 30px;
  max-width: 290px;
  color: var(--text-soft);
  font-family: "Playfair Display", serif;
  font-size: 1.06rem;
  line-height: 1.75;
}

.gift-options {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.gift-option {
  display: grid;
  grid-template-columns: 54px 1fr;
  gap: 14px;
  align-items: center;
  padding: 18px 16px;
  border-radius: 24px;
  background: rgba(255, 253, 247, 0.72);
  border: 1px solid rgba(201, 164, 92, 0.28);
  text-align: left;
  box-shadow: 0 14px 32px rgba(2, 47, 40, 0.08);
}

.gift-icon {
  width: 54px;
  height: 54px;
  border-radius: 999px;
  background:
    radial-gradient(circle at top, rgba(255, 253, 247, 0.95), rgba(221, 239, 232, 0.82));
  color: var(--emerald);
  border: 1px solid rgba(4, 107, 85, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
}

.gift-option h3 {
  margin: 0;
  color: var(--text-dark);
  font-family: "Playfair Display", serif;
  font-size: 1.25rem;
  line-height: 1.2;
}

.gift-option p {
  margin: 6px 0 0;
  color: var(--text-soft);
  font-size: 0.84rem;
  line-height: 1.45;
}

.muted-option {
  opacity: 0.72;
}

.gift-note {
  position: relative;
  z-index: 2;
  margin: 28px auto 0;
  max-width: 280px;
  color: var(--text-soft);
  font-size: 0.82rem;
  line-height: 1.6;
}

.gift-photo { position: relative; height: 340px; margin: 40px -24px -92px; overflow: hidden; mask-image: linear-gradient(180deg, transparent 0%, black 14%, black 86%, transparent 100%); }
.gift-photo img { width: 100%; height: 100%; object-fit: cover; object-position: 62% center; }

.gift-glow {
  position: absolute;
  border-radius: 999px;
  filter: blur(16px);
  opacity: 0.65;
}

.glow-one {
  width: 220px;
  height: 220px;
  top: -90px;
  right: -100px;
  background: rgba(201, 164, 92, 0.18);
}

.glow-two {
  width: 240px;
  height: 240px;
  left: -120px;
  bottom: -110px;
  background: rgba(4, 107, 85, 0.14);
}

@media (max-width: 480px) {
  .gift-section {
    padding: 84px 22px;
  }

  .gift-card {
    padding: 38px 22px;
  }

  .gift-title {
    font-size: clamp(2.8rem, 15vw, 4.1rem);
  }

  .gift-option {
    grid-template-columns: 50px 1fr;
    padding: 16px 14px;
  }

  .gift-icon {
    width: 50px;
    height: 50px;
  }
}
</style>
