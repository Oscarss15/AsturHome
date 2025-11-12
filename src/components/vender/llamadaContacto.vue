<template>
  <section class="contact-cta"  tabindex="0">
    <h2>{{ title }}</h2>
    <p>{{ description }}</p>
    <router-link :to="link" class="cta-button">{{ buttonText }}</router-link>
  </section>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: "¿Listo para vender tu vivienda?"
  },
  description: {
    type: String,
    default: "Nuestro equipo se pondrá en contacto contigo para tasar tu piso y gestionar la venta."
  },
  buttonText: {
    type: String,
    default: "Contactar ahora"
  },
  link: {
    type: String,
    default: "/contacto"
  }
});
</script>

<style scoped>
.contact-cta {
  text-align: center;
  margin: 3rem 0;
}

.contact-cta h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
  color: var(--primary-color);
}

.contact-cta p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
   color: var(--tertiary-color);
}

.cta-button {
  display: inline-block;
  padding: 1rem 2rem;
  background-color: var(--primary-color);
  color: white;
  font-weight: bold;
  border-radius: 8px;
  text-decoration: none;
  transition: transform 0.2s;
}

.cta-button:hover {
  transform: scale(1.05);
}
@media only screen and (max-width: 768px) {
  .contact-cta p {
  font-size: 1.0rem;
  text-align: center;
  margin-left: 18px;
  margin-right: 18px;

}}
</style>
