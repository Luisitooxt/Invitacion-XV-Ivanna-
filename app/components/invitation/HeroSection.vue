<template>
  <section class="hero-section">
    <div class="hero-bg-glow glow-left"></div>
    <div class="hero-bg-glow glow-right"></div>

    <div class="hero-ornament ornament-top"></div>
    <div class="hero-ornament ornament-bottom"></div>

    <div class="hero-content">
      <p
        v-motion
        :initial="{ opacity: 0, y: 24 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 900, delay: 150 } }"
        class="hero-eyebrow"
      >
        Una noche soñada está por comenzar
      </p>

      <div
        v-motion
        :initial="{ opacity: 0, scaleX: 0 }"
        :enter="{ opacity: 1, scaleX: 1, transition: { duration: 900, delay: 300 } }"
        class="decorative-line"
      ></div>

      <p
        v-motion
        :initial="{ opacity: 0, y: 24 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 900, delay: 450 } }"
        class="hero-event elegant-title"
      >
        Mis XV Años
      </p>

      <div
        v-motion
        :initial="{ opacity: 0, scale: 0.6, rotate: -20 }"
        :enter="{ opacity: 1, scale: 1, rotate: 0, transition: { duration: 900, delay: 600 } }"
        class="crown-mark"
      >
        ✦
      </div>

      <h1
        v-motion
        :initial="{ opacity: 0, y: 30, scale: 0.94 }"
        :enter="{ opacity: 1, y: 0, scale: 1, transition: { duration: 1100, delay: 760 } }"
        class="script-title hero-name"
      >
        Ivanna<br />
        Gisselle
      </h1>

      <p
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 900, delay: 1000 } }"
        class="hero-lastname"
      >
        Casarrubias Ocampo
      </p>

      <div
        v-motion
        :initial="{ opacity: 0, y: 30, scale: 0.96 }"
        :enter="{ opacity: 1, y: 0, scale: 1, transition: { duration: 900, delay: 1180 } }"
        class="hero-date-card glass-card"
      >
        <p class="date-label">Save the date</p>
        <p class="event-date">16 de octubre de 2026</p>
        <p class="event-place">Querétaro, México</p>
      </div>

      <div
        v-motion
        :initial="{ opacity: 0, y: 30, scale: 0.94 }"
        :enter="{ opacity: 1, y: 0, scale: 1, transition: { duration: 900, delay: 1280 } }"
        class="hero-photo-card"
      >
        <div class="photo-placeholder">
          <span class="photo-icon">✦</span>
          <p>Fotografía de Ivanna</p>
          <small>Próximamente</small>
        </div>
      </div>

      <div
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 900, delay: 1380 } }"
        class="hero-message"
      >
        <p>
          Hay momentos que se sueñan toda la vida,
          y este será uno de ellos.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  min-height: 100vh;
  padding: 78px 24px 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  text-align: center;

  background:
    radial-gradient(circle at top left, rgba(4, 107, 85, 0.14), transparent 34%),
    radial-gradient(circle at bottom right, rgba(201, 164, 92, 0.18), transparent 38%),
    linear-gradient(180deg, #fffdf7 0%, #f7f3ec 100%);
}

.hero-section::before {
  content: "";
  position: absolute;
  inset: 18px;
  border: 1px solid rgba(201, 164, 92, 0.28);
  border-radius: 32px;
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 3;
  width: 100%;
  max-width: 360px;
}

.hero-eyebrow {
  margin: 0;
  color: var(--emerald);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.hero-event {
  margin: 28px 0 0;
  color: var(--gold);
  font-size: 1.25rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.crown-mark {
  margin: 14px auto 0;
  width: 42px;
  height: 42px;
  border: 1px solid rgba(201, 164, 92, 0.55);
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--gold);
  background: rgba(255, 253, 247, 0.8);
  box-shadow: 0 12px 30px rgba(201, 164, 92, 0.2);
}

.hero-name {
  margin: 18px 0 0;
  color: var(--emerald);
  font-size: clamp(4.2rem, 17vw, 6.2rem);
  line-height: 0.75;
  text-shadow: 0 14px 34px rgba(4, 107, 85, 0.18);
}

.hero-lastname {
  margin: 18px 0 0;
  color: var(--text-soft);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.hero-date-card {
  width: 100%;
  max-width: 320px;
  margin: 38px auto 0;
  padding: 22px 18px;
}

.date-label {
  margin: 0 0 10px;
  color: var(--gold);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.event-date {
  margin: 0 0 6px;
  color: var(--text-dark);
  font-size: 1rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.event-place {
  margin: 0;
  color: var(--text-soft);
  font-size: 0.88rem;
}

.hero-photo-card {
  position: relative;
  width: 100%;
  max-width: 290px;
  height: 360px;
  margin: 32px auto 0;
  padding: 10px;
  border-radius: 160px 160px 32px 32px;
  background:
    linear-gradient(135deg, rgba(201, 164, 92, 0.7), rgba(255, 253, 247, 0.7)),
    rgba(255, 253, 247, 0.76);
  box-shadow:
    0 24px 55px rgba(2, 47, 40, 0.18),
    0 0 0 1px rgba(201, 164, 92, 0.28);
}

.hero-photo-card::before {
  content: "";
  position: absolute;
  inset: 20px;
  border: 1px solid rgba(201, 164, 92, 0.35);
  border-radius: 140px 140px 24px 24px;
  pointer-events: none;
  z-index: 2;
}

.photo-placeholder {
  width: 100%;
  height: 100%;
  border-radius: 150px 150px 24px 24px;
  background:
    radial-gradient(circle at top, rgba(201, 164, 92, 0.24), transparent 34%),
    radial-gradient(circle at bottom, rgba(4, 107, 85, 0.18), transparent 42%),
    linear-gradient(180deg, #fffdf7, #ddefe8);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  color: var(--emerald);
  text-align: center;
  overflow: hidden;
}

.photo-icon {
  font-size: 2.2rem;
  color: var(--gold);
  margin-bottom: 12px;
  text-shadow: 0 0 18px rgba(201, 164, 92, 0.45);
}

.photo-placeholder p {
  margin: 0;
  font-family: "Playfair Display", serif;
  font-size: 1.15rem;
  color: var(--emerald);
}

.photo-placeholder small {
  margin-top: 8px;
  color: var(--text-soft);
  font-size: 0.72rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.hero-message {
  max-width: 300px;
  margin: 32px auto 0;
  color: var(--text-soft);
  font-family: "Playfair Display", serif;
  font-size: 1.02rem;
  line-height: 1.7;
}

.hero-message p {
  margin: 0;
}

.hero-bg-glow {
  position: absolute;
  border-radius: 999px;
  filter: blur(16px);
  opacity: 0.7;
}

.glow-left {
  width: 210px;
  height: 210px;
  left: -110px;
  top: 120px;
  background: rgba(4, 107, 85, 0.16);
}

.glow-right {
  width: 220px;
  height: 220px;
  right: -120px;
  bottom: 90px;
  background: rgba(201, 164, 92, 0.18);
}

.hero-ornament {
  position: absolute;
  width: 210px;
  height: 210px;
  border: 1px solid rgba(201, 164, 92, 0.24);
  border-radius: 50%;
  opacity: 0.7;
}

.hero-ornament::before,
.hero-ornament::after {
  content: "";
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(4, 107, 85, 0.18);
}

.hero-ornament::before {
  inset: 20px;
}

.hero-ornament::after {
  inset: 42px;
}

.ornament-top {
  top: -94px;
  right: -94px;
}

.ornament-bottom {
  bottom: -100px;
  left: -100px;
}

@media (max-width: 480px) {
  .hero-section {
    padding: 70px 22px 64px;
  }

  .hero-eyebrow {
    font-size: 0.62rem;
  }

  .hero-event {
    font-size: 1.08rem;
  }

  .hero-name {
    font-size: clamp(3.9rem, 19vw, 5.4rem);
  }

  .hero-date-card {
    max-width: 300px;
  }

  .hero-photo-card {
    max-width: 270px;
    height: 330px;
  }
}
</style>