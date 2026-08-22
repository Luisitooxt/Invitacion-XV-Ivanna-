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

const openInvitation = () => {
  isInvitationOpen.value = true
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
</style>
