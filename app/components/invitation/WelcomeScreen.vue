<template>
  <section class="welcome-screen">
    <img
      class="welcome-photo"
      src="/images/ivanna/Ivanna05.webp"
      alt="Ivanna con su vestido verde"
      fetchpriority="high"
    />
    <div class="welcome-photo-overlay"></div>
    <div class="welcome-glow glow-top"></div>
    <div class="welcome-glow glow-bottom"></div>

    <div class="gold-particles">
      <span v-for="particle in 18" :key="particle"></span>
    </div>

    <div class="welcome-content">
      <p class="welcome-label">
        Una invitación especial para ti
      </p>

      <div class="decorative-line"></div>

      <p class="event-type elegant-title">
        Mis XV Años
      </p>

      <h1 class="script-title welcome-name">
        Ivanna
      </h1>

      <p class="welcome-subtitle">
        Una noche mágica está por comenzar
      </p>

      <p class="welcome-date">
        16 de octubre de 2026
      </p>

      <button class="open-button" @click="$emit('openInvitation')">
        Abrir invitación
      </button>
    </div>
  </section>
</template>

<style scoped>
.welcome-screen {
  position: relative;
  min-height: 100vh;
  padding: 48px 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  background: #022f28;
}

.welcome-photo,
.welcome-photo-overlay {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.welcome-photo {
  object-fit: cover;
  object-position: 52% center;
  filter: saturate(0.78) contrast(1.05);
}

.welcome-photo-overlay {
  background:
    linear-gradient(180deg, rgba(2, 31, 26, 0.55), rgba(2, 47, 40, 0.82)),
    radial-gradient(circle at 50% 36%, rgba(4, 107, 85, 0.18), transparent 48%);
}

.welcome-screen::before {
  content: "";
  position: absolute;
  inset: 18px;
  border: 1px solid rgba(201, 164, 92, 0.42);
  border-radius: 32px;
  pointer-events: none;
}

.welcome-screen::after {
  content: "";
  position: absolute;
  inset: 32px;
  border: 1px solid rgba(255, 253, 247, 0.14);
  border-radius: 26px;
  pointer-events: none;
}

.welcome-content {
  position: relative;
  z-index: 3;
  width: 100%;
  max-width: 360px;
  text-align: center;
  color: white;
  padding: 34px 22px;
  border-radius: 28px;
  background: rgba(2, 47, 40, 0.42);
  border: 1px solid rgba(234, 216, 166, 0.26);
  backdrop-filter: blur(6px);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.28);
}

.welcome-label {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: rgba(255, 253, 247, 0.82);
}

.event-type {
  margin: 38px 0 0;
  color: var(--gold-soft);
  font-size: 1.35rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.welcome-name {
  margin: 18px 0 0;
  font-size: clamp(4.1rem, 17vw, 5.9rem);
  line-height: 0.9;
  color: #fffdf7;
  text-shadow:
    0 0 22px rgba(201, 164, 92, 0.35),
    0 18px 55px rgba(0, 0, 0, 0.32);
}

.welcome-subtitle {
  margin: 20px auto 0;
  max-width: 270px;
  font-size: 0.76rem;
  line-height: 1.7;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(255, 253, 247, 0.78);
}

.welcome-date {
  margin: 34px 0 32px;
  color: var(--gold-soft);
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.open-button {
  border: 1px solid rgba(201, 164, 92, 0.72);
  border-radius: 999px;
  padding: 15px 30px;
  background: linear-gradient(135deg, var(--gold), var(--gold-soft));
  color: var(--emerald-dark);
  font-size: 0.86rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  box-shadow:
    0 18px 45px rgba(0, 0, 0, 0.28),
    0 0 26px rgba(201, 164, 92, 0.28);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease,
    filter 0.3s ease;
}

.open-button:hover {
  transform: translateY(-3px);
  box-shadow:
    0 24px 55px rgba(0, 0, 0, 0.34),
    0 0 34px rgba(201, 164, 92, 0.38);
  filter: brightness(1.04);
}

.open-button:active {
  transform: scale(0.97);
}

.welcome-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(8px);
  opacity: 0.55;
}

.glow-top {
  width: 220px;
  height: 220px;
  top: -80px;
  right: -90px;
  background: rgba(201, 164, 92, 0.26);
}

.glow-bottom {
  width: 260px;
  height: 260px;
  bottom: -100px;
  left: -120px;
  background: rgba(255, 253, 247, 0.16);
}

.gold-particles {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.gold-particles span {
  position: absolute;
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: rgba(234, 216, 166, 0.9);
  box-shadow: 0 0 16px rgba(234, 216, 166, 0.9);
  animation: floatParticle 7s ease-in-out infinite;
}

.gold-particles span:nth-child(1) {
  top: 12%;
  left: 12%;
  animation-delay: 0s;
}

.gold-particles span:nth-child(2) {
  top: 18%;
  left: 74%;
  animation-delay: 0.4s;
}

.gold-particles span:nth-child(3) {
  top: 26%;
  left: 42%;
  animation-delay: 0.8s;
}

.gold-particles span:nth-child(4) {
  top: 34%;
  left: 88%;
  animation-delay: 1.2s;
}

.gold-particles span:nth-child(5) {
  top: 42%;
  left: 18%;
  animation-delay: 1.6s;
}

.gold-particles span:nth-child(6) {
  top: 48%;
  left: 66%;
  animation-delay: 2s;
}

.gold-particles span:nth-child(7) {
  top: 58%;
  left: 8%;
  animation-delay: 2.4s;
}

.gold-particles span:nth-child(8) {
  top: 64%;
  left: 82%;
  animation-delay: 2.8s;
}

.gold-particles span:nth-child(9) {
  top: 72%;
  left: 34%;
  animation-delay: 3.2s;
}

.gold-particles span:nth-child(10) {
  top: 82%;
  left: 70%;
  animation-delay: 3.6s;
}

.gold-particles span:nth-child(11) {
  top: 88%;
  left: 22%;
  animation-delay: 4s;
}

.gold-particles span:nth-child(12) {
  top: 8%;
  left: 48%;
  animation-delay: 4.4s;
}

.gold-particles span:nth-child(13) {
  top: 22%;
  left: 28%;
  animation-delay: 4.8s;
}

.gold-particles span:nth-child(14) {
  top: 52%;
  left: 46%;
  animation-delay: 5.2s;
}

.gold-particles span:nth-child(15) {
  top: 76%;
  left: 54%;
  animation-delay: 5.6s;
}

.gold-particles span:nth-child(16) {
  top: 36%;
  left: 58%;
  animation-delay: 6s;
}

.gold-particles span:nth-child(17) {
  top: 68%;
  left: 16%;
  animation-delay: 6.4s;
}

.gold-particles span:nth-child(18) {
  top: 14%;
  left: 90%;
  animation-delay: 6.8s;
}

@keyframes floatParticle {
  0%,
  100% {
    transform: translateY(0) scale(1);
    opacity: 0.35;
  }

  50% {
    transform: translateY(-22px) scale(1.5);
    opacity: 1;
  }
}

@media (max-width: 480px) {
  .welcome-screen {
    padding: 42px 22px;
  }

  .welcome-screen::before {
    inset: 14px;
    border-radius: 28px;
  }

  .welcome-screen::after {
    inset: 27px;
    border-radius: 22px;
  }

  .welcome-label {
    font-size: 0.66rem;
    letter-spacing: 0.2em;
  }

  .event-type {
    font-size: 1.18rem;
  }

  .welcome-name {
    font-size: clamp(3.8rem, 20vw, 5.2rem);
  }

  .welcome-subtitle {
    font-size: 0.7rem;
  }

  .welcome-date {
    font-size: 0.82rem;
  }

  .open-button {
    padding: 14px 26px;
    font-size: 0.78rem;
  }
}
</style>
