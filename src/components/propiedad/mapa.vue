<template>
  <div class="map-container">
    <iframe
      :src="mapSrc"
      width="100%"
      height="450"
      style="border:0;"
      allowfullscreen=""
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade">
    </iframe>
  </div>
</template>

<script>
export default {
  name: "Mapa",
  data() {
    return {
      // URL de embed pública directamente en el componente
      mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2892.0538556415927!2d-5.668266223374112!3d43.54291925955584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd367c679bf76b3b%3A0xbf28895c5f425915!2sHotel%20Marqu%C3%A9s!5e0!3m2!1ses!2ses!4v1758020316106!5m2!1ses!2ses"
    };
  }
};
</script>

<style scoped>
.map-container {
  max-width: 800px;
  margin: 2rem auto;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0,0,0,0.2);
}
/* Para pantallas pequeñas */
@media (max-width: 768px) {
  .map-container {
    width: 90%;
    max-height: 300px;
  }
}
</style>
