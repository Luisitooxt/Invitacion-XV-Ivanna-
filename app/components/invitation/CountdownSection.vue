<template>
  <section class="countdown-section">
    <div class="countdown-glow glow-top"></div>
    <div class="countdown-glow glow-bottom"></div>

    <div class="countdown-content">
      <p
        v-motion
        :initial="{ opacity: 0, y: 22 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 800 } }"
        class="countdown-label"
      >
        La cuenta regresiva comenzó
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
        class="elegant-title countdown-title"
      >
        Faltan
      </h2>

      <div
        v-motion
        :initial="{ opacity: 0, y: 30, scale: 0.96 }"
        :visible-once="{ opacity: 1, y: 0, scale: 1, transition: { duration: 900, delay: 400 } }"
        class="countdown-card glass-card"
      >
        <div class="time-grid">
          <div class="time-box">
            <strong>{{ timeLeft.days }}</strong>
            <span>Días</span>
          </div>

          <div class="time-box">
            <strong>{{ timeLeft.hours }}</strong>
            <span>Horas</span>
          </div>

          <div class="time-box">
            <strong>{{ timeLeft.minutes }}</strong>
            <span>Minutos</span>
          </div>

          <div class="time-box">
            <strong>{{ timeLeft.seconds }}</strong>
            <span>Segundos</span>
          </div>
        </div>
      </div>

      <p
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 800, delay: 550 } }"
        class="countdown-message"
      >
        Cada día falta menos para celebrar una noche inolvidable.
      </p>

      <div class="countdown-photo" v-motion :initial="{ opacity: 0, scale: 0.96 }" :visible-once="{ opacity: 1, scale: 1, transition: { duration: 900 } }">
        <img src="/images/ivanna/Ivanna015.jpg.webp" alt="Ivanna junto al número 15" loading="lazy" />
      </div>
    </div>
  </section>
</template>

<script setup>
const eventDate = new Date('2026-10-16T17:00:00-06:00')

const timeLeft = ref({
  days: '000',
  hours: '00',
  minutes: '00',
  seconds: '00'
})

let intervalId = null

const formatNumber = (number, digits = 2) => {
  return String(number).padStart(digits, '0')
}

const updateCountdown = () => {
  const now = new Date()
  const difference = eventDate.getTime() - now.getTime()

  if (difference <= 0) {
    timeLeft.value = {
      days: '000',
      hours: '00',
      minutes: '00',
      seconds: '00'
    }

    if (intervalId) {
      clearInterval(intervalId)
    }

    return
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24))
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((difference / (1000 * 60)) % 60)
  const seconds = Math.floor((difference / 1000) % 60)

  timeLeft.value = {
    days: formatNumber(days, 3),
    hours: formatNumber(hours),
    minutes: formatNumber(minutes),
    seconds: formatNumber(seconds)
  }
}

onMounted(() => {
  updateCountdown()
  intervalId = setInterval(updateCountdown, 1000)
})

onBeforeUnmount(() => {
  if (intervalId) {
    clearInterval(intervalId)
  }
})
</script>

<style scoped>
.countdown-section {
  position: relative;
  padding: 86px 24px;
  overflow: hidden;
  text-align: center;

  background:
    radial-gradient(circle at 78% 10%, rgba(201, 164, 92, 0.24), transparent 34%),
    radial-gradient(circle at 10% 80%, rgba(12, 138, 106, 0.32), transparent 40%),
    linear-gradient(160deg, #021f1a 0%, #046b55 50%, #022f28 100%);
}

.countdown-section::before,
.countdown-section::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  height: 70px;
  z-index: 2;
  pointer-events: none;
}

.countdown-section::before { top: 0; background: linear-gradient(180deg, #f7f3ec, transparent); }
.countdown-section::after { bottom: 0; background: linear-gradient(0deg, #fffdf7, transparent); }

.countdown-content {
  position: relative;
  z-index: 3;
  max-width: 360px;
  margin: 0 auto;
}

.countdown-label {
  margin: 0;
  color: var(--gold-soft);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.countdown-title {
  margin: 28px 0 0;
  color: var(--ivory);
  font-size: 2.4rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.countdown-card {
  margin: 34px auto 0;
  padding: 18px;
  background: rgba(255, 253, 247, 0.94);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.34);
}

.time-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.time-box {
  min-height: 105px;
  padding: 16px 8px;
  border-radius: 24px;
  background:
    radial-gradient(circle at top, rgba(201, 164, 92, 0.18), transparent 48%),
    linear-gradient(180deg, rgba(255, 253, 247, 0.94), rgba(221, 239, 232, 0.65));
  border: 1px solid rgba(201, 164, 92, 0.28);
  box-shadow: 0 14px 30px rgba(2, 47, 40, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.time-box strong {
  color: var(--emerald);
  font-size: 2.15rem;
  line-height: 1;
  font-family: "Playfair Display", serif;
}

.time-box span {
  margin-top: 10px;
  color: var(--text-soft);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.countdown-message {
  max-width: 300px;
  margin: 30px auto 0;
  color: rgba(255, 253, 247, 0.86);
  font-family: "Playfair Display", serif;
  font-size: 1.04rem;
  line-height: 1.7;
}

.countdown-photo {
  position: relative;
  height: 310px;
  margin: 42px -24px -86px;
  overflow: hidden;
}

.countdown-photo::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(2, 47, 40, 0.9) 0%,
    transparent 9%,
    transparent 91%,
    rgba(2, 47, 40, 0.9) 100%
  );
}

.countdown-photo img { width: 100%; height: 100%; object-fit: cover; object-position: center; }

.countdown-glow {
  position: absolute;
  border-radius: 999px;
  filter: blur(16px);
  opacity: 0.65;
}

.glow-top {
  width: 190px;
  height: 190px;
  top: -70px;
  right: -80px;
  background: rgba(201, 164, 92, 0.2);
}

.glow-bottom {
  width: 220px;
  height: 220px;
  left: -110px;
  bottom: -90px;
  background: rgba(4, 107, 85, 0.14);
}

@media (max-width: 480px) {
  .countdown-section {
    padding: 78px 22px;
  }

  .countdown-title {
    font-size: 2.05rem;
  }

  .time-box {
    min-height: 98px;
  }

  .time-box strong {
    font-size: 1.9rem;
  }
}
</style>
