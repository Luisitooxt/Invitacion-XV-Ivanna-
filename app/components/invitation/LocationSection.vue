<template>
  <section class="location-section">
    <div class="location-glow glow-one"></div>
    <div class="location-glow glow-two"></div>

    <div class="location-content">
      <p
        v-motion
        :initial="{ opacity: 0, y: 22 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 800 } }"
        class="location-label"
      >
        Dónde y cuándo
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
        class="script-title location-title"
      >
        Ubicaciones
      </h2>

      <div class="location-list">
        <article
          v-motion
          :initial="{ opacity: 0, y: 30, scale: 0.96 }"
          :visible-once="{ opacity: 1, y: 0, scale: 1, transition: { duration: 900, delay: 350 } }"
          class="location-card glass-card pending-card"
        >
          <div class="card-shine"></div>

          <div class="location-icon">✦</div>

          <p class="location-type">Ceremonia</p>

          <h3>Iglesia Nuestra Señora de Guadalupe</h3>

          <p class="location-time">
            17:00 hrs
          </p>

          <p class="location-address">
            Jurica Campestre, Querétaro
          </p>

          <a class="location-button" href="https://maps.app.goo.gl/oB9rwhK2YaRJWg7Y6?g_st=iwb" target="_blank" rel="noopener noreferrer">Ver mapa</a>
        </article>

        <article
          v-motion
          :initial="{ opacity: 0, y: 30, scale: 0.96 }"
          :visible-once="{ opacity: 1, y: 0, scale: 1, transition: { duration: 900, delay: 500 } }"
          class="location-card glass-card featured-card"
        >
          <div class="card-shine"></div>

          <div class="location-icon">✦</div>

          <p class="location-type">Recepción</p>

          <h3>Amare Jardín Boutique</h3>

          <p class="location-time">
            A partir de las 18:30 hrs
          </p>

          <p class="location-address">
            Querétaro, México
          </p>

          <a
            class="location-button"
            href="https://www.google.com/maps/place/Amare+Jard%C3%ADn+Boutique/@20.682233,-100.4704956,17z/data=!4m14!1m7!3m6!1s0x85d3574560bccf13:0x575e50298f3b9495!2sAmare+Jard%C3%ADn+Boutique!8m2!3d20.682233!4d-100.4704956!16s%2Fg%2F11zjthnpyn!3m5!1s0x85d3574560bccf13:0x575e50298f3b9495!8m2!3d20.682233!4d-100.4704956!16s%2Fg%2F11zjthnpyn!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDcyMS4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver mapa
          </a>
        </article>
      </div>

      <figure class="location-photo">
        <img src="/images/ivanna/Ivanna08.webp" alt="Ivanna junto a una escultura" loading="lazy" />
      </figure>
    </div>
  </section>
</template>

<style scoped>
.location-section {
  position: relative;
  padding: 92px 24px;
  overflow: hidden;
  text-align: center;

  background:
    radial-gradient(circle at top right, rgba(201, 164, 92, 0.28), transparent 34%),
    radial-gradient(circle at bottom left, rgba(12, 138, 106, 0.34), transparent 42%),
    linear-gradient(155deg, #021f1a 0%, #046b55 48%, #022f28 100%);
}

.location-section::before,
.location-section::after { content: ""; position: absolute; left: 0; right: 0; height: 72px; z-index: 2; pointer-events: none; }
.location-section::before { top: 0; background: linear-gradient(180deg, #fffdf7, transparent); }
.location-section::after { bottom: 0; background: linear-gradient(0deg, #f7f3ec, transparent); }

.location-content {
  position: relative;
  z-index: 3;
  max-width: 360px;
  margin: 0 auto;
}

.location-label {
  margin: 0;
  color: var(--gold-soft);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.location-title {
  margin: 28px 0 0;
  color: var(--ivory);
  font-size: clamp(3.7rem, 16vw, 5.1rem);
  line-height: 0.9;
  text-shadow: 0 12px 30px rgba(4, 107, 85, 0.14);
}

.location-list {
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin-top: 42px;
}

.location-card {
  position: relative;
  padding: 40px 24px;
  overflow: hidden;
  border-radius: 32px;
  background:
    radial-gradient(circle at top, rgba(255, 253, 247, 0.95), rgba(255, 253, 247, 0.76)),
    linear-gradient(180deg, rgba(255, 253, 247, 0.86), rgba(221, 239, 232, 0.32));
  border: 1px solid rgba(201, 164, 92, 0.36);
  box-shadow:
    0 24px 65px rgba(2, 47, 40, 0.13),
    0 0 0 1px rgba(255, 253, 247, 0.65) inset;
}

.location-card::before {
  content: "";
  position: absolute;
  inset: 14px;
  border: 1px solid rgba(201, 164, 92, 0.32);
  border-radius: 24px;
  pointer-events: none;
  z-index: 1;
}

.location-card::after {
  content: "";
  position: absolute;
  top: 0;
  left: 50%;
  width: 42%;
  height: 4px;
  transform: translateX(-50%);
  border-radius: 999px;
  background: linear-gradient(90deg, transparent, var(--emerald), var(--gold), transparent);
  opacity: 0.9;
}

.featured-card {
  box-shadow:
    0 26px 70px rgba(4, 107, 85, 0.2),
    0 0 42px rgba(201, 164, 92, 0.12),
    0 0 0 1px rgba(255, 253, 247, 0.65) inset;
}

.featured-card::after {
  height: 5px;
  background: linear-gradient(90deg, transparent, var(--gold), var(--emerald), var(--gold), transparent);
}

.pending-card {
  opacity: 0.96;
}

.card-shine {
  position: absolute;
  width: 180px;
  height: 180px;
  top: -90px;
  right: -90px;
  border-radius: 999px;
  background: rgba(4, 107, 85, 0.1);
  filter: blur(12px);
  pointer-events: none;
}

.featured-card .card-shine {
  background: rgba(201, 164, 92, 0.16);
}

.location-icon {
  position: relative;
  z-index: 2;
  width: 58px;
  height: 58px;
  margin: 0 auto 18px;
  border-radius: 999px;
  background:
    radial-gradient(circle at top, rgba(255, 253, 247, 0.95), rgba(221, 239, 232, 0.82));
  color: var(--emerald);
  border: 1px solid rgba(4, 107, 85, 0.22);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
  box-shadow: 0 16px 34px rgba(4, 107, 85, 0.12);
}

.featured-card .location-icon {
  color: var(--gold);
  border-color: rgba(201, 164, 92, 0.48);
  background:
    radial-gradient(circle at top, rgba(255, 253, 247, 0.95), rgba(243, 230, 200, 0.72));
}

.location-type {
  position: relative;
  z-index: 2;
  margin: 0 0 14px;
  color: var(--gold);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.location-card h3 {
  position: relative;
  z-index: 2;
  margin: 0;
  color: var(--text-dark);
  font-family: "Playfair Display", serif;
  font-size: 1.65rem;
  line-height: 1.18;
  font-weight: 500;
}

.location-time {
  position: relative;
  z-index: 2;
  margin: 18px 0 0;
  color: var(--emerald);
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  font-size: 0.86rem;
}

.location-address {
  position: relative;
  z-index: 2;
  margin: 14px auto 0;
  max-width: 260px;
  color: var(--text-soft);
  font-family: "Playfair Display", serif;
  font-size: 1rem;
  line-height: 1.6;
}

.location-button {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 26px;
  min-width: 160px;
  border-radius: 999px;
  padding: 13px 24px;
  border: 1px solid rgba(201, 164, 92, 0.65);
  background: linear-gradient(135deg, var(--emerald), var(--emerald-dark));
  color: white;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  box-shadow: 0 16px 38px rgba(4, 107, 85, 0.25);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease,
    filter 0.3s ease;
}

.location-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 20px 46px rgba(4, 107, 85, 0.34);
  filter: brightness(1.04);
}

.featured-card .location-button {
  background: linear-gradient(135deg, var(--gold), var(--gold-soft));
  color: var(--emerald-dark);
  box-shadow: 0 16px 38px rgba(201, 164, 92, 0.28);
}

.disabled-button {
  opacity: 0.55;
  cursor: not-allowed;
}

.disabled-button:hover {
  transform: none;
  box-shadow: 0 16px 38px rgba(4, 107, 85, 0.25);
}

.location-photo { position: relative; height: 340px; margin: 44px -24px -92px; overflow: hidden; mask-image: linear-gradient(180deg, transparent 0%, black 15%, black 85%, transparent 100%); }
.location-photo img { width: 100%; height: 100%; object-fit: cover; object-position: 70% center; }

.location-glow {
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
  .location-section {
    padding: 84px 22px;
  }

  .location-card {
    padding: 36px 22px;
  }

  .location-title {
    font-size: clamp(3.3rem, 17vw, 4.5rem);
  }

  .location-card h3 {
    font-size: 1.45rem;
  }
}
</style>
