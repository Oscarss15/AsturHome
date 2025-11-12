<template>
  <section class="opiniones">
    <div class="opiniones-header">
      <h2>Lo que dicen nuestros clientes</h2>
      <p>Experiencias reales de personas que confiaron en nosotros</p>
    </div>

    <div class="opiniones-container">
      <!-- Card 1 -->
      <div class="opinion-card">
        <div class="opinion-header">
          <div class="avatar">A</div>
          <h3>Ana P.</h3>
        </div>
        <p class="opinion-text">
          Excelente servicio, me ayudaron a encontrar mi piso ideal rápidamente. 
          El equipo fue muy atento, resolvió todas mis dudas y me guió paso a paso. 
          Sin duda volvería a trabajar con ellos en el futuro.
        </p>
        <div class="stars">★★★★★</div>
      </div>

      <!-- Card 2 -->
      <div class="opinion-card">
        <div class="opinion-header">
          <div class="avatar">J</div>
          <h3>José M.</h3>
        </div>
        <p class="opinion-text">
          Muy profesionales y atentos. Recomiendo totalmente esta inmobiliaria. 
          Se aseguraron de que todo el proceso de compra fuera transparente y sin sorpresas. 
          Estoy muy satisfecho con el trato recibido.
        </p>
        <div class="stars">★★★★★</div>
      </div>

      <!-- Card 3 -->
      <div class="opinion-card">
        <div class="opinion-header">
          <div class="avatar">L</div>
          <h3>Laura G.</h3>
        </div>
        <p class="opinion-text">
          Me hicieron sentir segura durante todo el proceso de compra. 
          Siempre respondieron rápido y con claridad. 
          Su dedicación y profesionalidad me hicieron confiar plenamente en ellos.
        </p>
        <div class="stars">★★★★★</div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Sin lógica
</script>

<style scoped>
.opiniones {
  width: 100%;
  background-color: var(--secondary-color);
  padding: 6rem 2rem;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.opiniones-header {
  text-align: center;
  margin-bottom: 3rem;
}

.opiniones-header h2 {
  font-size: 2.8rem;
  font-weight: 700;
  font-family: "Lexend Deca", sans-serif;
  color: var(--primary-color);
  margin-bottom: 0.5rem;
}

.opiniones-header p {
  font-size: 1.2rem;
  color: #555;
}

/* Container de cards */
.opiniones-container {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  justify-content: center;
  max-width: 1200px;
}

/* Cards tamaño original pero con más contenido */
.opinion-card {
  background-color: white;
  border-radius: 16px;
  padding: 2rem;
  flex: 1 1 300px;
  max-width: 350px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 1rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 6px 25px rgba(0, 0, 0, 0.1);
}

.opinion-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
}

.opinion-header {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: var(--primary-color);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.2rem;
}

.opinion-header h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.opinion-text {
  font-size: 1rem;
  line-height: 1.6;
  color: #333;
  margin-top: 0.5rem;
}

/* Estrellas más grandes y abajo */
.stars {
  color: var(--primary-color);
  font-size: 1.5rem;
  margin-top: 1rem;
  text-align: left;
}

/* Responsive */
@media (max-width: 1024px) {
  .opiniones-header h2 {
    font-size: 2.4rem;
  }
  .opiniones-header p {
    font-size: 1.1rem;
  }
}

@media (max-width: 768px) {
  .opiniones-container {
    flex-direction: column;
    align-items: center;
  }

  .opinion-card {
    max-width: 90%;
  }
}

@media (max-width: 480px) {
  .opiniones-header h2 {
    font-size: 2rem;
  }

  .opiniones-header p {
    font-size: 1rem;
  }

  .opinion-card {
    padding: 1.8rem 1.5rem;
  }

  .avatar {
    width: 50px;
    height: 50px;
    font-size: 1.1rem;
  }

  .opinion-header h3 {
    font-size: 1.1rem;
  }

  .opinion-text {
    font-size: 0.95rem;
  }

  .stars {
    font-size: 1.3rem;
  }
}
</style>
