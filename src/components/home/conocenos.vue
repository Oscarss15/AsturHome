<template>
  <section class="conocenos">
    <div class="column left-column">
      <img src="/public/img/equipo/equipogrupo.png" alt="Nuestro equipo" class="team-photo" />
    </div>
    <div class="column right-column">
      <div class="content-wrapper">
        <h2>
          Conoce al <span>equipo</span> que hace tus sueños <span>posibles</span>
        </h2>
        <p>
          Detrás de cada propiedad hay un grupo de profesionales apasionados,
          dedicados a ayudarte a encontrar tu hogar ideal o vender tu inmueble con confianza.
          Descubre quiénes somos y por qué somos diferentes.
        </p>
        <router-link to="/equipo" class="conocenos-btn">Conócenos</router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
// No hay lógica
</script>

<style scoped>
.conocenos {
  display: grid;
  grid-template-columns: 1fr 1fr; /* dos columnas iguales */
  width: 100%;
  min-height: 90vh;
  background-color: var(--secondary-color);
}

.column {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  box-sizing: border-box;
}

.left-column {
  background-color: transparent; /* opcional, o puedes poner un color suave */
}

.team-photo {
  max-width: 100%;
  height: auto;
  border-radius: 12px;
  object-fit: cover;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.8);
}

.right-column {
  text-align: center; /* centrado horizontal */
}

.content-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center; /* centrado horizontal */
  gap: 1.5rem;
  max-width: 500px;
}

.content-wrapper h2 {
  font-size: 2.8rem;
  font-weight: 700;
  font-family: "Lexend Deca", sans-serif;
}

.content-wrapper h2 span {
  color: var(--primary-color);
}

.content-wrapper p {
  font-size: 1.2rem;
  line-height: 1.6;
}

.conocenos-btn {
  padding: 0.9rem 2.5rem;
  font-size: 1.2rem;
  font-weight: 600;
  border-radius: 50px;
  background-color: var(--primary-color);
  color: var(--secondary-color);
  text-decoration: none;
  transition: all 0.3s ease;
  border: 3px solid var(--primary-color);
}

.conocenos-btn:hover {
  background-color: var(--graphics-color1);
  color: var(--tertiary-color);
  transform: scale(1.05);
}

/* Responsive: apilar columnas en móviles */
@media (max-width: 768px) {
  .conocenos {
    grid-template-columns: 1fr; /* una columna */
  }

  .right-column {
    text-align: center;
  }

  .content-wrapper h2 {
    font-size: 2rem;
  }

  .content-wrapper p {
    font-size: 1rem;
  }

  .conocenos-btn {
    font-size: 1rem;
    padding: 0.8rem 2rem;
  }
}

@media (max-width: 480px) {
  .content-wrapper h2 {
    font-size: 1.8rem;
  }

  .content-wrapper p {
    font-size: 0.95rem;
  }

  .conocenos-btn {
    font-size: 0.9rem;
    padding: 0.7rem 1.8rem;
  }
}
</style>
