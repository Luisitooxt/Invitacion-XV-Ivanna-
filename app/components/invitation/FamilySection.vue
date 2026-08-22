<template>
  <section class="family-section">
    <div class="family-glow glow-one"></div>
    <div class="family-glow glow-two"></div>

    <div class="family-content">
      <p
        v-motion
        :initial="{ opacity: 0, y: 22 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 800 } }"
        class="family-label"
      >
        Con la bendición de Dios
      </p>

      <div
        v-motion
        :initial="{ opacity: 0, scaleX: 0 }"
        :visible-once="{ opacity: 1, scaleX: 1, transition: { duration: 800, delay: 150 } }"
        class="decorative-line"
      ></div>

      <div
        v-motion
        :initial="{ opacity: 0, y: 30, scale: 0.96 }"
        :visible-once="{ opacity: 1, y: 0, scale: 1, transition: { duration: 900, delay: 250 } }"
        class="family-card glass-card"
      >
        <span class="family-symbol">✦</span>

        <p class="family-intro">
          Te invito a compartir la alegría de celebrar mis XV años
          en compañía de mis papás y padrinos.
        </p>

        <div class="family-date-block">
          <p class="family-date-label">Te esperamos este</p>

          <div class="family-date">
            <span class="day-name">Viernes</span>
            <strong>16</strong>
            <span class="month-name">Octubre</span>
            <small>dos mil veintiséis</small>
          </div>
        </div>

        <div class="family-divider"></div>

        <div class="family-block">
          <p class="family-heading">Mis papás</p>

          <p class="family-name">Angel Iván Casarrubias Sandoval</p>
          <p class="family-name">Marisol Ocampo Arriaga</p>
        </div>

        <div class="family-divider"></div>

        <div class="family-block">
          <p class="family-heading">Mis padrinos</p>

          <p class="family-name">José Rafael Mena Duarte</p>
          <p class="family-name">Yessica Rodríguez Rodríguez</p>
        </div>
      </div>

      <div class="family-photo">
        <img src="/images/ivanna/Ivanna03.webp" alt="Ivanna celebrando sus quince años" loading="lazy" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.family-section {
  position: relative;
  padding: 90px 24px;
  overflow: hidden;
  text-align: center;

  background:
    radial-gradient(circle at top left, rgba(4, 107, 85, 0.14), transparent 34%),
    radial-gradient(circle at bottom right, rgba(201, 164, 92, 0.18), transparent 38%),
    linear-gradient(180deg, #f7f3ec 0%, #fffdf7 100%);
}

.family-content {
  position: relative;
  z-index: 3;
  max-width: 360px;
  margin: 0 auto;
}

.family-label {
  margin: 0;
  color: var(--emerald);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.family-card {
  position: relative;
  margin: 34px auto 0;
  padding: 42px 26px;
  overflow: hidden;
}

.family-card::before {
  content: "";
  position: absolute;
  inset: 14px;
  border: 1px solid rgba(201, 164, 92, 0.28);
  border-radius: 24px;
  pointer-events: none;
}

.family-symbol {
  position: relative;
  z-index: 2;
  display: inline-flex;
  width: 42px;
  height: 42px;
  margin: 0 auto 22px;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  color: var(--gold);
  border: 1px solid rgba(201, 164, 92, 0.46);
  background: rgba(255, 253, 247, 0.82);
  box-shadow: 0 12px 30px rgba(201, 164, 92, 0.18);
}

.family-intro {
  position: relative;
  z-index: 2;
  margin: 0 auto 34px;
  color: var(--text-soft);
  font-family: "Playfair Display", serif;
  font-size: 1.08rem;
  line-height: 1.85;
}

.family-date-block {
  position: relative;
  z-index: 2;
}

.family-date-label {
  margin: 0 0 16px;
  color: var(--text-dark);
  font-family: "Playfair Display", serif;
  font-size: 1.08rem;
}

.family-date {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.day-name,
.month-name {
  color: var(--gold);
  font-family: "Playfair Display", serif;
  font-size: 1.75rem;
  line-height: 1;
}

.family-date strong {
  color: var(--text-dark);
  font-family: "Playfair Display", serif;
  font-size: 4.2rem;
  line-height: 0.95;
  font-weight: 500;
}

.family-date small {
  margin-top: 4px;
  color: var(--gold);
  font-family: "Great Vibes", cursive;
  font-size: 1.6rem;
  line-height: 1;
}

.family-divider {
  position: relative;
  z-index: 2;
  width: 90px;
  height: 1px;
  margin: 34px auto;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
}

.family-block {
  position: relative;
  z-index: 2;
}

.family-heading {
  margin: 0 0 18px;
  color: var(--emerald);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.family-name {
  margin: 8px 0;
  color: var(--text-dark);
  font-family: "Playfair Display", serif;
  font-size: 1.18rem;
  line-height: 1.45;
}

.family-photo {
  height: 440px;
  margin: 40px -24px -90px;
  overflow: hidden;
  mask-image: linear-gradient(180deg, transparent 0%, black 13%, black 87%, transparent 100%);
}

.family-photo img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 63%; }

.family-glow {
  position: absolute;
  border-radius: 999px;
  filter: blur(16px);
  opacity: 0.65;
}

.glow-one {
  width: 210px;
  height: 210px;
  top: -90px;
  right: -100px;
  background: rgba(201, 164, 92, 0.18);
}

.glow-two {
  width: 230px;
  height: 230px;
  left: -120px;
  bottom: -100px;
  background: rgba(4, 107, 85, 0.14);
}

@media (max-width: 480px) {
  .family-section {
    padding: 82px 22px;
  }

  .family-card {
    padding: 38px 22px;
  }

  .family-intro {
    font-size: 1rem;
  }

  .day-name,
  .month-name {
    font-size: 1.55rem;
  }

  .family-date strong {
    font-size: 3.8rem;
  }

  .family-name {
    font-size: 1.08rem;
  }
}
</style>
