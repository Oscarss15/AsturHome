<template>
  <footer class="footer-nav">
    <!-- Redes sociales -->
    <ul class="navigation" role="list">
      <li>
        <a href="https://www.linkedin.com/in/oscar-sordo-somohano/" target="_blank" rel="noopener" class="icon">
          <i class="fab fa-linkedin-in"></i>
        </a>
      </li>
      <li>
        <a href="https://github.com/Oscarss15" target="_blank" rel="noopener" class="icon">
          <i class="fab fa-github"></i>
        </a>
      </li>
      <li>
        <a href="https://tu-portfolio.com" target="_blank" rel="noopener" class="icon">
          <i class="fas fa-briefcase"></i>
        </a>
      </li>
    </ul>

    <!-- Contacto directo -->
    <p class="contact-info">
      <a href="mailto:oscar15-91@hotmail.com">oscar15-91@hotmail.com</a> 

    </p>

    <!-- Mensaje opcional -->
    <p class="message">
      Si quieres contactarme, no dudes en escribirme.
    </p>

    <!-- Copyright -->
    <p class="copyright">
      &copy; 2025 Oscar Sordo. Todos los derechos reservados.
    </p>
  </footer>
</template>

<script setup>
// No hay lógica de momento, todo es visual
</script>

<style scoped>
.footer-nav {
  width: 100%;
  padding: 2rem 0 1rem 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: var(--primary-color);
  text-align: center;
}

ul.navigation {
  display: flex;
  gap: 2.5rem; /* distancia entre iconos */
  list-style: none;
  padding: 0;
  margin: 0 0 1rem 0;
}

a.icon {
  display: grid;
  grid-template-areas: "center";
  place-items: center;
  font-size: 1.5rem;
  width: 4rem;
  aspect-ratio: 1;
  border-radius: 50%;
  color: #ffffff;
  background-image:
    conic-gradient(var(--clr-accent-500) var(--rotation), transparent var(--rotation));
  transition: color 0.2s ease-in-out, --rotation 0.3s ease-in-out;
}

a.icon > * {
  grid-area: center;
}

a.icon::before {
  content: "";
  grid-area: center;
  width: 90%;
  aspect-ratio: inherit;
  background-color: var(--clr-neutral-500);
  border-radius: inherit;
}

a.icon:hover {
  color: var(--clr-accent-500);
  --rotation: 100%;
}

.contact-info {
  margin: 0.5rem 0;
  font-size: 0.9rem;
  color: var(--secondary-color);
}

.contact-info a {
  text-decoration: underline;
   color: var(--secondary-color);
}

.message {
  margin: 0.5rem 0;
  font-size: 0.85rem;
  color: var(--secondary-color);
}

.copyright {
  margin-top: 0.5rem;
  font-size: 0.75rem;
  color: var(--secondary-color);
}
</style>

<style>
:root {
  --clr-neutral-500: var(--graphics-color1);
  --clr-accent-500: white;
}

/* Necesario que funcione la animación de conic-gradient */
@property --rotation {
  syntax: "<percentage>";
  inherits: true;
  initial-value: 0%;
}
</style>
