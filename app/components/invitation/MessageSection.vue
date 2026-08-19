<template>
  <section class="message-section">
    <div class="message-glow glow-one"></div>
    <div class="message-glow glow-two"></div>

    <div class="message-content">
      <p
        v-motion
        :initial="{ opacity: 0, y: 22 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 800 } }"
        class="message-label"
      >
        Con mucho cariño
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
        class="message-card glass-card"
      >
        <span class="message-symbol">✦</span>

        <h2 class="script-title message-title">
          Ivanna Gisselle
        </h2>

        <p class="message-text">
          Hay recuerdos que se guardan para siempre en el corazón.
          Hoy quiero compartir contigo la alegría de celebrar mis XV años,
          rodeada de las personas que forman parte de mi vida y de mis sueños.
        </p>

        <p class="message-text">
          Tu presencia hará que esta noche sea aún más especial.
        </p>
      </div>

      <figure
        v-motion
        :initial="{ opacity: 0, y: 28 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 900, delay: 420 } }"
        class="message-photo"
      >
        <img src="/images/ivanna/Ivanna02.webp" alt="Ivanna en los jardines" loading="lazy" />
      </figure>
    </div>
  </section>
</template>

<style scoped>
.message-section {
  position: relative;
  padding: 90px 24px;
  overflow: hidden;
  text-align: center;

  background:
    radial-gradient(circle at top right, rgba(201, 164, 92, 0.16), transparent 34%),
    radial-gradient(circle at bottom left, rgba(4, 107, 85, 0.12), transparent 38%),
    linear-gradient(180deg, #fffdf7 0%, #f7f3ec 100%);
}

.message-content {
  position: relative;
  z-index: 3;
  max-width: 360px;
  margin: 0 auto;
}

.message-label {
  margin: 0;
  color: var(--emerald);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.message-card {
  position: relative;
  margin: 34px auto 0;
  padding: 42px 26px;
  overflow: hidden;
}

.message-card::before {
  content: "";
  position: absolute;
  inset: 14px;
  border: 1px solid rgba(201, 164, 92, 0.28);
  border-radius: 24px;
  pointer-events: none;
}

.message-symbol {
  display: inline-flex;
  width: 42px;
  height: 42px;
  margin: 0 auto 16px;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  color: var(--gold);
  border: 1px solid rgba(201, 164, 92, 0.46);
  background: rgba(255, 253, 247, 0.8);
  box-shadow: 0 12px 30px rgba(201, 164, 92, 0.18);
}

.message-title {
  margin: 0 0 26px;
  color: var(--emerald);
  font-size: clamp(3rem, 14vw, 4.6rem);
  line-height: 0.95;
  text-shadow: 0 12px 30px rgba(4, 107, 85, 0.14);
}

.message-text {
  margin: 0 auto;
  color: var(--text-soft);
  font-family: "Playfair Display", serif;
  font-size: 1.06rem;
  line-height: 1.85;
}

.message-text + .message-text {
  margin-top: 20px;
  color: var(--text-dark);
}

.message-photo {
  height: 470px;
  margin: 38px -24px -90px;
  overflow: hidden;
  mask-image: linear-gradient(180deg, transparent 0%, black 14%, black 86%, transparent 100%);
}

.message-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 70%;
}

.message-glow {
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
  width: 210px;
  height: 210px;
  right: -100px;
  bottom: -80px;
  background: rgba(201, 164, 92, 0.2);
}

@media (max-width: 480px) {
  .message-section {
    padding: 82px 22px;
  }

  .message-card {
    padding: 38px 22px;
  }

  .message-title {
    font-size: clamp(2.8rem, 15vw, 4rem);
  }

  .message-text {
    font-size: 1rem;
  }
}
</style>
