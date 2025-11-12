<template>
  <section class="benefits"  tabindex="0">
    <div class="benefit" v-for="(card, index) in cards" :key="index">
      <h2>{{ card.title }}</h2>
      <p>{{ card.description }}</p>
    </div>
  </section>
</template>

<script setup>
const cards = [
  {
    title: "1. Valoración gratuita",
    description: "Nuestros expertos tasan tu vivienda sin compromiso."
  },
  {
    title: "2. Publicidad profesional",
    description: "Tu piso llegará a cientos de compradores interesados."
  },
  {
    title: "3. Cierre rápido",
    description: "Nos encargamos de toda la gestión legal y administrativa."
  }
];
</script>

<style scoped>
.benefits {
  display: flex;
  justify-content: space-around;
  margin: 5rem 0;
  flex-wrap: wrap;
  text-align: center;
  color: var(--tertiary-color);
}

.benefit {
  max-width: 300px;
  background-color: var(--secondary-color);
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.benefit h2 {
  margin-bottom: 0.8rem;
  font-size: 1.4rem;
  
}

.benefit p {
  font-size: 1rem;
}
@media only screen and (max-width: 768px) {
  .benefits{
  margin: 2rem;
  gap:2rem;
}}
</style>
