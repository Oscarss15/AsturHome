<template>
  <section class="contact-form"  tabindex="0">
    <h2>Contáctanos</h2>
    <p>Completa el formulario y nuestro equipo se pondrá en contacto contigo lo antes posible.</p>

    <form @submit.prevent="handleSubmit">
      <!-- Nombre -->
      <div class="form-group">
        <label for="name">Nombre</label>
        <input 
          type="text" 
          id="name" 
          v-model="form.name" 
          required 
          placeholder="Tu nombre completo"
        />
      </div>

      <!-- Teléfono -->
      <div class="form-group">
        <label for="phone">Número de móvil</label>
        <input 
          type="tel" 
          id="phone" 
          v-model="form.phone" 
          required 
          placeholder="+34 600 000 000"
          pattern="[0-9+ ]{6,15}"
        />
      </div>

      <!-- Email -->
      <div class="form-group">
        <label for="email">Correo electrónico</label>
        <input 
          type="email" 
          id="email" 
          v-model="form.email" 
          required 
          placeholder="tucorreo@ejemplo.com"
        />
      </div>

      <!-- Asunto -->
      <div class="form-group">
        <label for="subject">Asunto</label>
        <input 
          type="text" 
          id="subject" 
          v-model="form.subject" 
          required 
          placeholder="Motivo de tu mensaje"
        />
      </div>

      <!-- Mensaje -->
      <div class="form-group">
        <label for="message">Mensaje</label>
        <textarea 
          id="message" 
          v-model="form.message" 
          rows="5" 
          required 
          placeholder="Escribe aquí tu mensaje"
        ></textarea>
      </div>

      <button type="submit" class="submit-btn">
        Enviar mensaje
      </button>
    </form>
  </section>
</template>

<script setup>
import { reactive } from "vue";
import Swal from "sweetalert2";

// Estado del formulario
const form = reactive({
  name: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
});

// Evento de envío
const handleSubmit = async () => {
  console.log("Datos enviados:", form);

  // Mostrar alerta con SweetAlert2
  await Swal.fire({
    title: "¡Mensaje enviado!",
    text: "Tu mensaje ha sido enviado con éxito.",
    icon: "success",
    confirmButtonText: "Aceptar",
    confirmButtonColor: "var(--primary-color)",
    iconColor:"var(--primary-color)",
  });

  // Limpiar formulario
  Object.keys(form).forEach(key => form[key] = "");
};
</script>

<style scoped>
.contact-form {
  max-width: 700px;
  margin: 3rem auto;
  padding: 3rem;
  background-color: var(--secondary-color);
  color: var(--tertiary-color);
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  text-align: center;
  font-family: "Lexend Deca", sans-serif;
}

.contact-form h2 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.contact-form p {
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

form {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

label {
  font-weight: bold;
  margin-bottom: 0.4rem;
}

input, textarea {
  width: 100%;
  padding: 0.7rem;
  border: 1px solid var(--quaternary-color);
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

input:focus, textarea:focus {
  outline: none;
  border-color: var(--primary-color);
}

.submit-btn {
  background-color: var(--primary-color);
  color: white;
  padding: 0.9rem;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.2s;
}

.submit-btn:hover {
  background-color: var(--graphics-color1);
}

@media only screen and (max-width: 768px) {
  .contact-form {
    max-width: 90%;
    padding: 2rem;
  }
}
</style>
