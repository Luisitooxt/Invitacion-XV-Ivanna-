<template>
  <section class="itinerary-section">
    <div class="itinerary-glow glow-one"></div>
    <div class="itinerary-glow glow-two"></div>

    <div class="itinerary-content">
      <p
        v-motion
        :initial="{ opacity: 0, y: 22 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 800 } }"
        class="itinerary-label"
      >
        No te lo puedes perder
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
        class="script-title itinerary-title"
      >
        Itinerario
      </h2>

      <div
        v-motion
        :initial="{ opacity: 0, y: 30, scale: 0.96 }"
        :visible-once="{ opacity: 1, y: 0, scale: 1, transition: { duration: 900, delay: 350 } }"
        class="itinerary-card glass-card"
      >
        <div class="timeline">
          <div
            v-for="item in itinerary"
            :key="item.title"
            class="timeline-item"
          >
            <div class="timeline-icon">
              {{ item.icon }}
            </div>

            <div class="timeline-info">
              <p class="timeline-time">{{ item.time }}</p>
              <h3>{{ item.title }}</h3>
              <span>{{ item.description }}</span>
            </div>
          </div>
        </div>
      </div>

      <p
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 800, delay: 500 } }"
        class="itinerary-note"
      >
        <span class="itinerary-note-icon">✦</span>
        <span>
          Los horarios son aproximados y podrán ajustarse de acuerdo con el desarrollo
          del evento.
        </span>
      </p>

      <div class="itinerary-photo"><img src="/images/ivanna/Ivanna07.webp" alt="Ivanna en el jardín" loading="lazy" /></div>
    </div>
  </section>
</template>

<script setup>
const itinerary = [
  {
    time: '17:00 hrs',
    title: 'Ceremonia religiosa',
    description: 'Un momento de fe y gratitud.',
    icon: '✦'
  },
  {
    time: '18:00 hrs',
    title: 'Cóctel',
    description: 'Un momento para brindar y dar la bienvenida.',
    icon: '❋'
  },
  {
    time: '19:00 hrs',
    title: 'Cena',
    description: 'Momento para compartir y disfrutar juntos.',
    icon: '♡'
  },
  {
    time: '20:30 hrs',
    title: 'Vals',
    description: 'El momento más emotivo de la noche.',
    icon: '✧'
  },
  {
    time: '21:00 hrs',
    title: 'Baile',
    description: 'La fiesta continúa con música y alegría.',
    icon: '✺'
  },
  {
    time: '23:30 hrs',
    title: 'Banda',
    description: 'Música en vivo para seguir celebrando.',
    icon: '♫'
  },
  {
    time: '01:00 hrs',
    title: 'Tornafiesta',
    description: 'El cierre perfecto para una noche inolvidable.',
    icon: '✦'
  }
]
</script>

<style scoped>
.itinerary-section {
  position: relative;
  padding: 92px 24px;
  overflow: hidden;
  text-align: center;

  background:
    radial-gradient(circle at top left, rgba(4, 107, 85, 0.14), transparent 34%),
    radial-gradient(circle at bottom right, rgba(201, 164, 92, 0.18), transparent 38%),
    linear-gradient(180deg, #f7f3ec 0%, #fffdf7 100%);
}

.itinerary-content {
  position: relative;
  z-index: 3;
  max-width: 360px;
  margin: 0 auto;
}

.itinerary-label {
  margin: 0;
  color: var(--emerald);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.itinerary-title {
  margin: 28px 0 0;
  color: var(--emerald);
  font-size: clamp(3.8rem, 16vw, 5.2rem);
  line-height: 0.9;
  text-shadow: 0 12px 30px rgba(4, 107, 85, 0.14);
}

.itinerary-card {
  position: relative;
  margin: 42px auto 0;
  padding: 34px 22px;
  overflow: hidden;
}

.itinerary-card::before {
  content: "";
  position: absolute;
  inset: 14px;
  border: 1px solid rgba(201, 164, 92, 0.28);
  border-radius: 24px;
  pointer-events: none;
}

.timeline {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.timeline::before {
  content: "";
  position: absolute;
  top: 12px;
  bottom: 12px;
  left: 28px;
  width: 1px;
  background: linear-gradient(
    180deg,
    transparent,
    rgba(201, 164, 92, 0.8),
    rgba(4, 107, 85, 0.45),
    transparent
  );
}

.timeline-item {
  position: relative;
  display: grid;
  grid-template-columns: 56px 1fr;
  gap: 16px;
  align-items: center;
  text-align: left;
}

.timeline-icon {
  position: relative;
  z-index: 2;
  width: 56px;
  height: 56px;
  border-radius: 999px;
  background:
    radial-gradient(circle at top, rgba(255, 253, 247, 0.95), rgba(221, 239, 232, 0.82));
  color: var(--gold);
  border: 1px solid rgba(201, 164, 92, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;
  box-shadow: 0 14px 30px rgba(2, 47, 40, 0.12);
}

.timeline-info {
  position: relative;
  z-index: 2;
  padding: 16px 16px;
  border-radius: 22px;
  background: rgba(255, 253, 247, 0.66);
  border: 1px solid rgba(201, 164, 92, 0.22);
}

.timeline-time {
  margin: 0 0 6px;
  color: var(--emerald);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.timeline-info h3 {
  margin: 0;
  color: var(--text-dark);
  font-family: "Playfair Display", serif;
  font-size: 1.28rem;
  line-height: 1.2;
  font-weight: 600;
}

.timeline-info span {
  display: block;
  margin-top: 8px;
  color: var(--text-soft);
  font-family: "Playfair Display", serif;
  font-size: 0.95rem;
  line-height: 1.5;
}

.itinerary-note {
  max-width: 300px;
  margin: 30px auto 0;
  padding: 18px 20px;
  color: #49675f;
  font-family: "Playfair Display", serif;
  font-size: 0.9rem;
  line-height: 1.65;
  border: 1px solid rgba(201, 164, 92, 0.3);
  border-radius: 22px;
  background: rgba(255, 253, 247, 0.72);
  box-shadow: 0 14px 34px rgba(2, 47, 40, 0.07);
}

.itinerary-note-icon {
  display: block;
  margin-bottom: 8px;
  color: var(--gold);
  font-size: 0.9rem;
}

.itinerary-photo { height: 460px; margin: 36px -24px -92px; overflow: hidden; mask-image: linear-gradient(180deg, transparent 0%, black 14%, black 86%, transparent 100%); }
.itinerary-photo img { width: 100%; height: 100%; object-fit: cover; object-position: 55% 65%; }

.itinerary-glow {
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
  .itinerary-section {
    padding: 84px 22px;
  }

  .itinerary-card {
    padding: 32px 20px;
  }

  .itinerary-title {
    font-size: clamp(3.3rem, 17vw, 4.6rem);
  }

  .timeline-item {
    grid-template-columns: 52px 1fr;
    gap: 14px;
  }

  .timeline::before {
    left: 26px;
  }

  .timeline-icon {
    width: 52px;
    height: 52px;
  }

  .timeline-info {
    padding: 15px 14px;
  }
}
</style>
