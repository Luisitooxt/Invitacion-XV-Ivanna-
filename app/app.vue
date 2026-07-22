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