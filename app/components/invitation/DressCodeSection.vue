<template>
  <section class="dress-section">
    <div class="dress-glow glow-one"></div>
    <div class="dress-glow glow-two"></div>

    <div class="dress-content">
      <p
        v-motion
        :initial="{ opacity: 0, y: 22 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 800 } }"
        class="dress-label"
      >
        Para esta noche especial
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
        class="script-title dress-title"
      >
        Código de vestimenta
      </h2>

      <div
        v-motion
        :initial="{ opacity: 0, y: 30, scale: 0.96 }"
        :visible-once="{ opacity: 1, y: 0, scale: 1, transition: { duration: 900, delay: 350 } }"
        class="dress-card glass-card"
      >
        <div class="dress-icon-group">
          <div class="dress-icon">♕</div>
          <div class="dress-icon">✦</div>
        </div>

        <p class="dress-type">
          Etiqueta formal
        </p>

        <p class="dress-description">
          Te pedimos asistir con vestimenta elegante para acompañar
          esta celebración tan especial.
        </p>

        <div class="ladies-dresscode">
          <span class="ladies-symbol">✦</span>
          <div>
            <p class="ladies-title">Damas</p>
            <p class="ladies-detail">Vestido largo</p>
          </div>
        </div>

        <div class="reserved-colors">
          <p class="reserved-title">Colores reservados</p>

          <div class="color-row">
            <span class="color-swatch green"></span>
            <p>Verde</p>
          </div>
        </div>

        <div class="dress-warning">
          <span>!</span>
          <p>
            Agradecemos evitar este tono, reservado especialmente para la quinceañera.
          </p>
        </div>
      </div>
      <div class="dress-photo"><img src="/images/ivanna/Ivanna06.webp" alt="Ivanna luciendo el tono verde reservado" loading="lazy" /></div>
    </div>
  </section>
</template>

<style scoped>
.dress-section {
  position: relative;
  padding: 92px 24px;
  overflow: hidden;
  text-align: center;

  background:
    radial-gradient(circle at top right, rgba(201, 164, 92, 0.16), transparent 36%),
    radial-gradient(circle at bottom left, rgba(112, 151, 130, 0.18), transparent 42%),
    linear-gradient(180deg, #fffdf7 0%, #e9f0e9 55%, #f7f3ec 100%);
}

.dress-content {
  position: relative;
  z-index: 3;
  max-width: 360px;
  margin: 0 auto;
}

.dress-label {
  margin: 0;
  color: var(--emerald);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.dress-title {
  margin: 28px 0 0;
  color: var(--emerald);
  font-size: clamp(3.2rem, 14vw, 4.7rem);
  line-height: 0.92;
  text-shadow: 0 12px 30px rgba(4, 107, 85, 0.14);
}

.dress-card {
  position: relative;
  margin: 42px auto 0;
  padding: 42px 24px;
  overflow: hidden;
  background: rgba(255, 253, 247, 0.95);
  box-shadow: 0 26px 70px rgba(2, 47, 40, 0.12);
}

.dress-card::before {
  content: "";
  position: absolute;
  inset: 14px;
  border: 1px solid rgba(201, 164, 92, 0.28);
  border-radius: 24px;
  pointer-events: none;
}

.dress-card::after {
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

.dress-icon-group {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-bottom: 26px;
}

.dress-icon {
  width: 68px;
  height: 68px;
  border-radius: 999px;
  background:
    radial-gradient(circle at top, rgba(255, 253, 247, 0.95), rgba(221, 239, 232, 0.82));
  color: var(--gold);
  border: 1px solid rgba(201, 164, 92, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.7rem;
  box-shadow: 0 16px 34px rgba(4, 107, 85, 0.12);
}

.dress-type {
  position: relative;
  z-index: 2;
  margin: 0;
  color: var(--gold);
  font-family: "Playfair Display", serif;
  font-size: 1.9rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.dress-description {
  position: relative;
  z-index: 2;
  margin: 24px auto 0;
  max-width: 285px;
  color: var(--text-soft);
  font-family: "Playfair Display", serif;
  font-size: 1.04rem;
  line-height: 1.7;
}

.ladies-dresscode {
  position: relative;
  z-index: 2;
  max-width: 250px;
  margin: 28px auto 0;
  padding: 16px 20px;
  border: 1px solid rgba(201, 164, 92, 0.32);
  border-radius: 22px;
  background: linear-gradient(135deg, rgba(255, 253, 247, 0.86), rgba(243, 230, 200, 0.32));
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  text-align: left;
}

.ladies-symbol {
  color: var(--gold);
  font-size: 1rem;
}

.ladies-title {
  margin: 0;
  color: var(--emerald);
  font-size: 0.66rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.ladies-detail {
  margin: 4px 0 0;
  color: var(--text-dark);
  font-family: "Playfair Display", serif;
  font-size: 1.18rem;
  line-height: 1.2;
}

.reserved-colors {
  position: relative;
  z-index: 2;
  margin: 32px auto 0;
  padding: 22px 20px;
  border-radius: 24px;
  background: rgba(255, 253, 247, 0.72);
  border: 1px solid rgba(201, 164, 92, 0.32);
}

.reserved-title {
  margin: 0 0 18px;
  color: var(--emerald);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.color-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

.color-row + .color-row {
  margin-top: 14px;
}

.color-row p {
  margin: 0;
  color: var(--text-dark);
  font-family: "Playfair Display", serif;
  font-size: 1.22rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.color-swatch {
  width: 54px;
  height: 24px;
  border-radius: 999px;
  border: 1px solid rgba(36, 59, 53, 0.12);
  box-shadow: 0 8px 18px rgba(2, 47, 40, 0.12);
}

.color-swatch.green {
  background: linear-gradient(135deg, #315b49, #6f8573);
}

.color-swatch.ocher {
  background: linear-gradient(135deg, #b58a56, #d6b27a);
}

.dress-warning {
  position: relative;
  z-index: 2;
  margin: 30px auto 0;
  padding: 18px 18px;
  border-radius: 22px;
  background: rgba(221, 239, 232, 0.62);
  border: 1px solid rgba(4, 107, 85, 0.18);
  display: flex;
  align-items: flex-start;
  gap: 12px;
  text-align: left;
}

.dress-photo { height: 440px; margin: 38px -24px -92px; overflow: hidden; mask-image: linear-gradient(180deg, transparent 0%, black 14%, black 86%, transparent 100%); }
.dress-photo img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 62%; }

.dress-warning span {
  width: 26px;
  height: 26px;
  flex: 0 0 26px;
  border-radius: 999px;
  background: var(--emerald);
  color: white;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dress-warning p {
  margin: 0;
  color: var(--text-dark);
  font-size: 0.86rem;
  line-height: 1.55;
  font-weight: 600;
}

.dress-glow {
  position: absolute;
  border-radius: 999px;
  filter: blur(16px);
  opacity: 0.65;
}

.glow-one {
  width: 210px;
  height: 210px;
  top: -90px;
  left: -100px;
  background: rgba(4, 107, 85, 0.14);
}

.glow-two {
  width: 230px;
  height: 230px;
  right: -120px;
  bottom: -100px;
  background: rgba(201, 164, 92, 0.2);
}

@media (max-width: 480px) {
  .dress-section {
    padding: 84px 22px;
  }

  .dress-card {
    padding: 38px 22px;
  }

  .dress-title {
    font-size: clamp(2.9rem, 15vw, 4.2rem);
  }

  .dress-type {
    font-size: 1.55rem;
  }

  .dress-icon {
    width: 62px;
    height: 62px;
  }
}
</style>
