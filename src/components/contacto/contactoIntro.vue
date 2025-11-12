<template>
  <section class="equipo-intro"  tabindex="0">
    <h2>Te acompañamos
      en cada paso para que tu venta sea eficiente y rentable</h2>


    <!-- Bloque de contacto directo con iconos -->
    <div class="contact-info">
      <p>¿Prefieres hablar directamente con nosotros?</p>
      <ul>
        <li>
          <a href="tel:+34123456789" aria-label="Llamar por teléfono">
            <!-- Icono Teléfono -->
            <svg xmlns="http://www.w3.org/2000/svg" 
                 width="22" height="22" viewBox="0 0 24 24" 
                 fill="none" stroke="currentColor" stroke-width="2" 
                 stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 
                       19.79 19.79 0 0 1-8.63-3.07 
                       19.5 19.5 0 0 1-6-6 
                       19.79 19.79 0 0 1-3.07-8.63 
                       A2 2 0 0 1 4.11 2h3a2 2 0 
                       0 1 2 1.72c.13.96.37 1.89.72 
                       2.78a2 2 0 0 1-.45 2.11L8.09 
                       9.91a16 16 0 0 0 6 6l1.3-1.3a2 
                       2 0 0 1 2.11-.45c.89.35 1.82.59 
                       2.78.72a2 2 0 0 1 1.72 2.04z"/>
            </svg>
            +34 123 456 789
          </a>
        </li>
        <li>
          <a href="mailto:info@tuinmobiliaria.com" aria-label="Enviar correo">
            <!-- Icono Correo -->
            <svg xmlns="http://www.w3.org/2000/svg" 
                 width="22" height="22" viewBox="0 0 24 24" 
                 fill="none" stroke="currentColor" stroke-width="2" 
                 stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 4h16v16H4z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            info@tuinmobiliaria.com
          </a>
        </li>
      </ul>
    </div>

    <p class="cta-text">
      O rellena el formulario a continuación y uno de nuestros asesores te
      responderá lo antes posible.
    </p>
  </section>
</template>

<style scoped>
.equipo-intro {
  text-align: center;
  padding: 4rem 2rem;
  background-color: var(--secondary-color);
  color: var(--tertiary-color);
  font-family: "Lexend Deca", sans-serif;
}

.equipo-intro h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.equipo-intro p {
  font-size: 1.2rem;
}

.contact-info {
  margin: 2rem 0;
  font-size: 1.1rem;
}

.contact-info ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.contact-info li {
  margin: 1rem 0;
}

.contact-info a {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  color: var(--primary-color);
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s;
}

.contact-info a:hover {
  color: var(--graphics-color1);
}

.contact-info svg {
  flex-shrink: 0;
}
.cta-text {
  margin-top: 2rem;
  font-size: 1.2rem;
  font-weight: bold;
}
</style>
