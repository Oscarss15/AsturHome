<template>
  <div class="info-wrapper">
    <div class="info-grid">
      <div class="info-card">
        <h3>Dormitorios</h3>
        <Bed class="info-icon" />
        <p>3</p>
      </div>

      <div class="info-card">
        <h3>Baños</h3>
        <Bath class="info-icon" />
        <p>2</p>
      </div>

      <div class="info-card">
        <h3>Superficie</h3>
        <Ruler class="info-icon" />
        <p>120 m²</p>
      </div>

      <div class="info-card">
        <h3>Garaje</h3>
        <Car class="info-icon" />
        <p>1</p>
      </div>

      <div class="info-card">
        <h3>Antigüedad</h3>
        <Clock class="info-icon" />
        <p>10 años</p>
      </div>

      <div class="info-card">
        <h3>Tipo</h3>
        <Home class="info-icon" />
        <p>Piso</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Bed, Bath, Ruler, Car, Clock, Home } from "lucide-vue-next";
</script>

<style scoped>
/* Contenedor centrado */
.info-wrapper {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 1.5rem;
 
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* siempre 3 columnas */
  gap: 2rem;
  margin: 2rem 0;
}

.info-card {
  background: var(--secondary-color, #f4f4f4);
  border-radius: 15px;
  padding: 1.5rem 1rem;
  text-align: center;
  box-shadow: 0 4px 10px rgba(0,0,0,0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
}

.info-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 14px rgba(0,0,0,0.12);
}

.info-card h3 {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--tertiary-color, #333);
  margin-bottom: 1rem;
  font-family: "Lexend Deca", sans-serif;
}

.info-icon {
  width: 70px;
  height: 70px;
  color: var(--primary-color, #437D5A);
  margin: 1rem 0;
}

.info-card p {
  font-size: 1.4rem;
  font-weight: bold;
  margin: 0;
  color: var(--quaternary-color, #222);
  font-family: "Lexend Deca", sans-serif;
}

/* Responsive */
@media (max-width: 900px) {
  .info-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .info-grid {
    grid-template-columns: 1fr;
  }
}
</style>
