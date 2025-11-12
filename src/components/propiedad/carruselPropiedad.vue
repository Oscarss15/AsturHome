<template>
  <div class="carousel">
    <!-- Contenedor de imágenes -->
    <div class="carousel-track" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
      <div class="carousel-slide" v-for="(img, idx) in images" :key="idx">
        <img :src="img" alt="" />
      </div>
    </div>

    <!-- Botones de navegación -->
    <button class="carousel-btn left" @click="prev">‹</button>
    <button class="carousel-btn right" @click="next">›</button>
  </div>
</template>

<script>
export default {
  name: "PureCarousel",
  data() {
    return {
      currentIndex: 0,
      images: [
        new URL('/public/img/propiedad/casa.jpg', import.meta.url).href,
        new URL('/public/img/propiedad/casa2.jpg', import.meta.url).href,
        new URL('/public/img/propiedad/casa3.jpg', import.meta.url).href,
        new URL('/public/img/propiedad/casa4.jpg', import.meta.url).href,
      ],
    };
  },
  methods: {
    next() {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
    },
    prev() {
      this.currentIndex =
        (this.currentIndex - 1 + this.images.length) % this.images.length;
    },
  },
};
</script>

<style scoped>
.carousel {
  position: relative;
  width: 100%;
  height: 700px; 
  overflow: hidden;
  background-color: var(--secondary-color);
    display: flex;              
  justify-content: center;    
  align-items: center;    
}

.carousel-track {
  display: flex;
  transition: transform 0.5s ease-in-out;
       

}

.carousel-slide {
  min-width: 100%;
  box-sizing: border-box;
      display: flex;              
  justify-content: center;    
  align-items: center;  
  
}

.carousel-slide img {
  width: 60%;
  height: 100%;      
  display: block;
  object-fit: contain;
  border-radius: 15px; 
  border: 2px solid white;
 

}
.carousel-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(0,0,0,0.5);
  border: none;
  color: white;
  font-size: 2rem;
  padding: 0.5rem 1rem;
  cursor: pointer;
  z-index: 2;
}

.carousel-btn.left {
  left: 10px;
}

.carousel-btn.right {
  right: 10px;
}

.carousel-btn:hover {
  background-color: rgba(0,0,0,0.8);
}
/* Ajustes para pantallas pequeñas */
@media (max-width: 768px) {
  .carousel {
    height: 400px; /* menos alto en móvil */
  }

  .carousel-slide img {
    width: 90%;   /* ocupa casi todo el ancho del contenedor */
    height: auto; /* mantiene proporción */
  }

  .carousel-btn {
    font-size: 1.5rem; /* botones más pequeños */
    padding: 0.3rem 0.6rem;
  }
}

/* Ajustes extra para móviles muy pequeños */
@media (max-width: 480px) {
  .carousel {
    height: 300px;
  }

  .carousel-slide img {
    width: 95%;
  }

  .carousel-btn {
    font-size: 1.2rem;
    padding: 0.2rem 0.5rem;
  }
}
</style>
