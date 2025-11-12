<template>
  <div class="house-text-description">
    <!-- Icono de casa -->
    <div class="icon-container">
      <svg xmlns="http://www.w3.org/2000/svg" class="house-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M3 9.75L12 4l9 5.75V21a1 1 0 01-1 1h-6v-6H10v6H4a1 1 0 01-1-1V9.75z"/>
      </svg>
    </div>

    <p class="description">
      Esta casa ofrece un diseño moderno con amplios espacios y luz natural. 
      Cuenta con tres habitaciones, dos baños completos y una cocina totalmente equipada. 
      Su jardín trasero es perfecto para reuniones familiares o para disfrutar de la tranquilidad del entorno. 
      Ubicada en un vecindario seguro y con fácil acceso a servicios, esta propiedad es ideal para quienes buscan confort y estilo.

      La sala de estar es amplia y luminosa, con ventanales que permiten una excelente iluminación durante todo el día. 
      Los acabados interiores combinan elegancia y funcionalidad, con suelos de madera de alta calidad y paredes pintadas en tonos neutros que crean un ambiente cálido y acogedor. 
      Cada habitación está diseñada para maximizar el espacio y la comodidad, ofreciendo suficiente almacenamiento y privacidad para toda la familia.

      La cocina es moderna y práctica, equipada con electrodomésticos de última generación y encimeras de granito, perfecta para quienes disfrutan de la cocina y de reuniones familiares alrededor de la mesa. 
      Los baños cuentan con sanitarios modernos, bañeras y duchas de diseño contemporáneo, pensados para brindar comodidad y estilo.

      El jardín trasero es un verdadero oasis, con espacio suficiente para una zona de barbacoa, juegos para niños o un pequeño huerto. 
      La propiedad incluye además un garaje amplio y seguro, ideal para dos vehículos, y un acceso cómodo desde la calle principal. 
      Los alrededores ofrecen parques, colegios y tiendas cercanas, lo que hace que esta casa no solo sea hermosa, sino también muy práctica para la vida diaria.

      Con su combinación de estilo, comodidad y ubicación, esta casa representa una oportunidad única para quienes buscan un hogar que cumpla con todas sus necesidades y expectativas. 
      Es perfecta tanto para una familia que busca estabilidad y confort como para alguien que valora un entorno seguro y tranquilo, sin sacrificar el acceso a servicios y entretenimiento. 
      Cada detalle de esta propiedad ha sido cuidadosamente pensado para ofrecer una experiencia de vida inigualable.
    </p>
  </div>
</template>

<script>
export default {
  name: "HouseTextDescription"
};

</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,100..900&family=Dancing+Script:wght@400..700&family=Lexend+Deca:wght@100..900&family=Pacifico&display=swap");

.house-text-description {
  max-width: 1200px;
  margin: 3rem auto;
  padding: 0 1rem;
  text-align: center;
  line-height: 1.8;
  color: #2c3e50;
  font-family: 'Helvetica Neue', Arial, sans-serif;
}

.icon-container {
  margin-bottom: 1rem;
}

.house-icon {
  width: 50px;
  height: 50px;
  color: var(--primary-color);
}

.description {
  font-size: 1.1rem;
  color: #555;
  font-weight: 400;
  white-space: pre-line;
    text-align: justify;
}
.description::first-letter {
  font-size: 3rem;          
  font-weight: bold;
  color: var(--primary-color);
  float: left;               
  line-height: 1;             
  margin-right: 0.15em;      
  margin-top: -0.4em;  
  font-family: "Dancing Script", cursive;      
}
@media (max-width: 768px) {
  .description {
    font-size: 0.95rem; 
   
  }
.description::first-letter {
    
  margin-top: -0.5em;  

}

}
</style>
