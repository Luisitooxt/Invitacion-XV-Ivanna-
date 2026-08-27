<template>
  <main class="invitation-page">
    <div class="mobile-frame">
      <Transition name="fade-invitation" mode="out-in">
        <WelcomeScreen
          v-if="!isInvitationOpen"
          key="welcome"
          @open-invitation="openInvitation"
        />

        <div v-else key="invitation-content">
          <HeroSection />
          <CountdownSection />
          <MessageSection />
          <FamilySection />
          <LocationSection />
          <ItinerarySection />
          <DressCodeSection />
          <GiftSection />
          <ConfirmationSection />
        </div>
      </Transition>

      <audio
        ref="backgroundAudio"
        src="/audio/cancion-ivanna.mp3"
        preload="metadata"
        loop
        @play="isMusicPlaying = true"
        @pause="isMusicPlaying = false"
        @error="hasAudioError = true"
      ></audio>

      <Transition name="music-control">
        <button
          v-if="isInvitationOpen && !hasAudioError"
          class="music-button"
          :class="{ 'is-playing': isMusicPlaying }"
          type="button"
          :aria-label="isMusicPlaying ? 'Pausar música' : 'Reproducir música'"
          :title="isMusicPlaying ? 'Pausar música' : 'Reproducir música'"
          @click="toggleMusic"
        >
          <span v-if="isMusicPlaying" class="pause-icon" aria-hidden="true">
            <i></i><i></i>
          </span>
          <span v-else class="note-icon" aria-hidden="true">♫</span>
        </button>
      </Transition>
    </div>
  </main>
</template>

<script setup>
import WelcomeScreen from './components/invitation/WelcomeScreen.vue'
import HeroSection from './components/invitation/HeroSection.vue'
import CountdownSection from './components/invitation/CountdownSection.vue'
import MessageSection from './components/invitation/MessageSection.vue'
import FamilySection from './components/invitation/FamilySection.vue'
import LocationSection from './components/invitation/LocationSection.vue'
import ItinerarySection from './components/invitation/ItinerarySection.vue'
import DressCodeSection from './components/invitation/DressCodeSection.vue'
import GiftSection from './components/invitation/GiftSection.vue'
import ConfirmationSection from './components/invitation/ConfirmationSection.vue'

const isInvitationOpen = ref(false)
const backgroundAudio = ref(null)
const isMusicPlaying = ref(false)
const hasAudioError = ref(false)

const openInvitation = () => {
  isInvitationOpen.value = true

  if (backgroundAudio.value) {
    backgroundAudio.value.volume = 0.28
    backgroundAudio.value.play().catch(() => {
      isMusicPlaying.value = false
    })
  }
}

const toggleMusic = () => {
  if (!backgroundAudio.value) return

  if (backgroundAudio.value.paused) {
    backgroundAudio.value.play().catch(() => {
      isMusicPlaying.value = false
    })
  } else {
    backgroundAudio.value.pause()
  }
}
</script>

<style scoped>
.fade-invitation-enter-active,
.fade-invitation-leave-active {
  transition:
    opacity 0.9s ease,
    transform 0.9s ease,
    filter 0.9s ease;
}

.fade-invitation-enter-from {
  opacity: 0;
  transform: translateY(24px) scale(0.98);
  filter: blur(8px);
}

.fade-invitation-leave-to {
  opacity: 0;
  transform: translateY(-24px) scale(1.02);
  filter: blur(8px);
}

.music-button {
  position: fixed;
  z-index: 50;
  right: max(18px, calc((100vw - 480px) / 2 + 18px));
  bottom: 20px;
  width: 50px;
  height: 50px;
  padding: 0;
  border: 1px solid rgba(234, 216, 166, 0.72);
  border-radius: 50%;
  background: linear-gradient(145deg, var(--emerald), var(--emerald-dark));
  color: var(--ivory);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    0 14px 34px rgba(2, 47, 40, 0.32),
    0 0 0 5px rgba(255, 253, 247, 0.7);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.music-button::before {
  content: "";
  position: absolute;
  inset: 5px;
  border: 1px solid rgba(234, 216, 166, 0.35);
  border-radius: 50%;
}

.music-button:hover { transform: translateY(-2px); }
.music-button:active { transform: scale(0.94); }

.music-button.is-playing {
  box-shadow:
    0 14px 34px rgba(2, 47, 40, 0.32),
    0 0 0 5px rgba(255, 253, 247, 0.72),
    0 0 24px rgba(201, 164, 92, 0.34);
}

.note-icon {
  position: relative;
  z-index: 2;
  color: var(--gold-soft);
  font-family: "Playfair Display", serif;
  font-size: 1.25rem;
}

.pause-icon {
  position: relative;
  z-index: 2;
  display: flex;
  gap: 5px;
}

.pause-icon i {
  display: block;
  width: 3px;
  height: 15px;
  border-radius: 999px;
  background: var(--gold-soft);
}

.music-control-enter-active,
.music-control-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.music-control-enter-from,
.music-control-leave-to {
  opacity: 0;
  transform: translateY(12px) scale(0.85);
}
</style>
