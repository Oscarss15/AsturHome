<template>
  <section class="contacta">
    <div class="contacta-content">
      <h2>
        ¿Quieres <span>vender</span> o <span>alquilar</span> tu propiedad?
      </h2>
      <p>
        Estamos aquí para ayudarte a conseguir el mejor resultado.
        Ponte en contacto con nosotros y te asesoramos sin compromiso.
      </p>

      <router-link to="/contacto" class="contacta-btn">
        Contáctanos
      </router-link>
    </div>
  </section>
</template>

<script setup>
// No hay lógica aún
</script>

<style scoped>
.contacta {
  min-height: 90vh; /* más flexible que height */
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--primary-color);
  color: var(--secondary-color);
  text-align: center;
  padding: 2rem;
  box-sizing: border-box;
}

.contacta-content {
  max-width: 800px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center; /* mantiene centrado vertical */
  gap: 1.5rem;
}

.contacta h2 {
  font-size: 3rem;
  font-weight: 700;
  line-height: 1.2;
  font-family: "Lexend Deca", sans-serif;
}

.contacta h2 span {
  color: var(--graphics-color1);
}

.contacta p {
  font-size: 1.3rem;
  max-width: 700px;
  line-height: 1.6;
}

.contacta-btn {
  margin-top: 1.5rem;
  padding: 0.9rem 2.5rem;
  font-size: 1.2rem;
  font-weight: 600;
  background-color: var(--graphics-color1);
  color: var(--tertiary-color);
  border-radius: 50px;
  text-decoration: none;
  transition: all 0.3s ease;
  border: 3px solid var(--secondary-color);
}

.contacta-btn:hover {
  background-color: var(--secondary-color);
  color: var(--primary-color);
  transform: scale(1.05);
}

/* ✅ Responsive */
@media (max-width: 1024px) {
  .contacta h2 {
    font-size: 2.4rem;
  }

  .contacta p {
    font-size: 1.1rem;
    padding: 0 1rem;
  }

  .contacta-btn {
    font-size: 1rem;
    padding: 0.8rem 2rem;
  }
}

@media (max-width: 600px) {
  .contacta {
    min-height: 100vh; /* sigue centrado en móviles */
    padding: 3rem 1rem;
  }

  .contacta-content {
    justify-content: center;
    text-align: center;
  }

  .contacta h2 {
    font-size: 1.8rem;
  }

  .contacta p {
    font-size: 1rem;
  }

  .contacta-btn {
    font-size: 0.95rem;
    padding: 0.7rem 1.8rem;
  }
}
</style>
