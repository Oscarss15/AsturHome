<template>
  <section class="equipo-intro"  tabindex="0">
    <h2>200.000 €</h2>
  
  </section>
</template>

<script setup>
</script>

<style scoped>
.equipo-intro {
  display: flex;                
  flex-direction: column;       
  justify-content: center;      
  align-items: center;         
  text-align: center;           

  background-color: var(--secondary-color);
  color: var(--tertiary-color);
  font-family: "Lexend Deca", sans-serif;
  height: 100%;                 
}

.equipo-intro h2 {
  font-size: 4rem;

}

.equipo-intro p {
  font-size: 1.2rem;
}
</style>
