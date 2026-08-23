<template>
  <section class="confirmation-section">
    <div class="confirmation-glow glow-one"></div>
    <div class="confirmation-glow glow-two"></div>

    <div
      v-motion
      :initial="{ opacity: 0, y: 30, scale: 0.97 }"
      :visible-once="{ opacity: 1, y: 0, scale: 1, transition: { duration: 900 } }"
      class="confirmation-card"
    >
      <span class="confirmation-symbol">✦</span>

      <p class="confirmation-label">Esperamos contar contigo</p>

      <div class="decorative-line"></div>

      <h2 class="script-title confirmation-title">Confirma tu asistencia</h2>

      <p class="confirmation-message">
        Será un honor compartir contigo esta noche tan especial.
        Elige el tipo de confirmación que corresponde a tu invitación.
      </p>

      <div class="confirmation-options">
        <div class="confirmation-option">
          <p class="option-type">Confirmación familiar</p>
          <p class="option-description">Para familias o invitaciones con acompañantes.</p>
          <a
            class="confirmation-button"
            :href="familyWhatsAppUrl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Confirmar asistencia familiar por WhatsApp"
          >
            <span class="whatsapp-icon" aria-hidden="true">♡</span>
            <span>Confirmación familiar</span>
          </a>
        </div>

        <div class="confirmation-option individual-option">
          <p class="option-type">Confirmación individual</p>
          <p class="option-description">Para amigos e invitados que asistirán individualmente.</p>
          <a
            class="confirmation-button individual-button"
            :href="individualWhatsAppUrl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Confirmar asistencia individual por WhatsApp"
          >
            <span class="whatsapp-icon" aria-hidden="true">♡</span>
            <span>Confirmación individual</span>
          </a>
        </div>
      </div>

      <p class="confirmation-date">16 · octubre · 2026</p>
    </div>
  </section>
</template>

<script setup>
const whatsAppNumber = '5214424518038'

const familyConfirmationMessage = `Hola, con mucha alegría deseo confirmar la asistencia de mi familia a los XV años de Ivanna Gisselle.

Mi nombre es: __________

Número de acompañantes: __________

Gracias por permitirnos ser parte de esta noche tan especial.`

const individualConfirmationMessage = `Hola, con mucha alegría deseo confirmar mi asistencia a los XV años de Ivanna Gisselle.

Mi nombre es: __________

Gracias por permitirme ser parte de esta noche tan especial.`

const familyWhatsAppUrl = `https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(familyConfirmationMessage)}`
const individualWhatsAppUrl = `https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(individualConfirmationMessage)}`
</script>

<style scoped>
.confirmation-section {
  position: relative;
  padding: 92px 24px 110px;
  overflow: hidden;
  text-align: center;
  background:
    radial-gradient(circle at 88% 10%, rgba(201, 164, 92, 0.2), transparent 34%),
    radial-gradient(circle at 8% 88%, rgba(86, 137, 115, 0.18), transparent 38%),
    linear-gradient(180deg, #fffdf7 0%, #e8f0e9 55%, #f7f3ec 100%);
}

.confirmation-card {
  position: relative;
  z-index: 2;
  max-width: 360px;
  margin: 0 auto;
  padding: 48px 26px 42px;
  overflow: hidden;
  border: 1px solid rgba(201, 164, 92, 0.38);
  border-radius: 34px;
  background: rgba(255, 253, 247, 0.82);
  box-shadow:
    0 26px 70px rgba(2, 47, 40, 0.13),
    0 0 0 1px rgba(255, 255, 255, 0.62) inset;
  backdrop-filter: blur(8px);
}

.confirmation-card::before {
  content: "";
  position: absolute;
  inset: 14px;
  border: 1px solid rgba(201, 164, 92, 0.25);
  border-radius: 26px;
  pointer-events: none;
}

.confirmation-card::after {
  content: "";
  position: absolute;
  top: 0;
  left: 50%;
  width: 46%;
  height: 4px;
  transform: translateX(-50%);
  border-radius: 999px;
  background: linear-gradient(90deg, transparent, var(--gold), var(--emerald), var(--gold), transparent);
}

.confirmation-symbol {
  position: relative;
  z-index: 2;
  display: inline-flex;
  width: 58px;
  height: 58px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(201, 164, 92, 0.45);
  border-radius: 50%;
  color: var(--gold);
  background: linear-gradient(180deg, #fffdf7, #f3e6c8);
  box-shadow: 0 14px 32px rgba(201, 164, 92, 0.18);
}

.confirmation-label {
  position: relative;
  z-index: 2;
  margin: 24px 0 0;
  color: var(--emerald);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.confirmation-title {
  position: relative;
  z-index: 2;
  margin: 26px 0 0;
  color: var(--emerald);
  font-size: clamp(3rem, 14vw, 4.5rem);
  line-height: 0.94;
  text-shadow: 0 12px 30px rgba(4, 107, 85, 0.12);
}

.confirmation-message {
  position: relative;
  z-index: 2;
  max-width: 285px;
  margin: 28px auto 0;
  color: var(--text-soft);
  font-family: "Playfair Display", serif;
  font-size: 1rem;
  line-height: 1.7;
}

.confirmation-options {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-top: 30px;
}

.confirmation-option {
  padding: 22px 16px 18px;
  border: 1px solid rgba(201, 164, 92, 0.3);
  border-radius: 24px;
  background: rgba(255, 253, 247, 0.68);
  box-shadow: 0 14px 32px rgba(2, 47, 40, 0.07);
}

.individual-option {
  background: rgba(232, 240, 233, 0.68);
  border-color: rgba(4, 107, 85, 0.2);
}

.option-type {
  margin: 0;
  color: var(--emerald);
  font-family: "Playfair Display", serif;
  font-size: 1.18rem;
  font-weight: 600;
}

.option-description {
  max-width: 245px;
  margin: 8px auto 0;
  color: var(--text-soft);
  font-size: 0.76rem;
  line-height: 1.5;
}

.confirmation-button {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 11px;
  width: min(100%, 286px);
  margin-top: 18px;
  padding: 14px 16px;
  border: 1px solid rgba(201, 164, 92, 0.72);
  border-radius: 999px;
  background: linear-gradient(135deg, var(--emerald), var(--emerald-dark));
  color: #fffdf7;
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  box-shadow:
    0 18px 42px rgba(4, 107, 85, 0.25),
    0 0 24px rgba(201, 164, 92, 0.14);
  transition: transform 0.3s ease, box-shadow 0.3s ease, filter 0.3s ease;
}

.individual-button {
  background: linear-gradient(135deg, #b9924f, var(--gold-soft));
  color: var(--emerald-dark);
  box-shadow:
    0 18px 42px rgba(201, 164, 92, 0.24),
    0 0 24px rgba(4, 107, 85, 0.1);
}

.confirmation-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 22px 50px rgba(4, 107, 85, 0.32);
  filter: brightness(1.05);
}

.confirmation-button:active { transform: scale(0.98); }

.whatsapp-icon {
  display: inline-flex;
  width: 25px;
  height: 25px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 253, 247, 0.55);
  border-radius: 50%;
  font-size: 0.9rem;
}

.confirmation-date {
  position: relative;
  z-index: 2;
  margin: 24px 0 0;
  color: var(--gold);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.confirmation-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(18px);
}

.glow-one {
  width: 220px;
  height: 220px;
  top: -100px;
  right: -110px;
  background: rgba(201, 164, 92, 0.16);
}

.glow-two {
  width: 240px;
  height: 240px;
  bottom: -120px;
  left: -120px;
  background: rgba(4, 107, 85, 0.13);
}

@media (max-width: 480px) {
  .confirmation-section { padding: 84px 22px 100px; }
  .confirmation-card { padding: 44px 22px 38px; }
  .confirmation-title { font-size: clamp(2.8rem, 15vw, 4rem); }
}
</style>
