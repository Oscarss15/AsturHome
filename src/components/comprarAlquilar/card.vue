<template>
  <div class="property-card">
    <!-- Imagen de fondo -->
    <div
      class="background-image"
      :style="{ backgroundImage: 'url(' + property.image + ')' }"
    ></div>

    <!-- Overlay "Ver más" -->
    <div class="overlay" @click="verInfo">
      <span>Ver Info</span>
    </div>

    <!-- Franja superior: Barrio -->
    <div class="card-top">
      <span class="property-neighborhood">{{ property.neighborhood }}</span>
    </div>

    <!-- Información inferior -->
    <div class="card-bottom">
      <div class="divider"></div>
      <div class="property-features">
        <span class="icon-feature"><BedIcon /> {{ property.bedrooms }}</span>
        <span class="icon-feature"><BathIcon /> {{ property.bathrooms }}</span>
        <span class="icon-feature"><SquareMetersIcon /> {{ property.area }} m²</span>
      </div>
      <div class="divider"></div>
      <div class="property-price">
        {{ property.price }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import ventaImg from "/public/img/venta/gijon.jpg";
import { Bed, Bath, Square } from "lucide-vue-next";

// Iconos
const BedIcon = Bed;
const BathIcon = Bath;
const SquareMetersIcon = Square;

const props = defineProps({
  property: {
    type: Object,
    required: true,
    default: () => ({
      id: 1,
      image: ventaImg,
      neighborhood: "Barrio Ejemplo",
      price: "250,000 €",
      bedrooms: 3,
      bathrooms: 2,
      area: 120,
    }),
  },
});

const router = useRouter();

const verInfo = () => {
  if (!props.property.id) {
    console.error("⚠️ La propiedad no tiene un id definido");
    return;
  }
  router.push({ name: "Propiedad", params: { id: props.property.id } });
};
</script>

<style scoped>
/* ✅ estilos intactos */
.property-card {
  width: 300px;
  height: 400px;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
  margin: 10px;
  border-radius: 12px;
}

.property-card:hover {
  box-shadow: 0 15px 25px var(--primary-color)
}

.background-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  z-index: 0;
  background-blend-mode: darken;
  background-color: rgba(0, 0, 0, 0.2);
  transition: transform 0.5s ease, filter 0.5s ease;
}

.property-card:hover .background-image {
  transform: scale(1.08) translateY(-10px);
  filter: blur(2px) brightness(0.9);
}

.card-top,
.card-bottom {
  position: relative;
  z-index: 1;
}

.card-top {
  height: 10%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--primary-color);
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
}

.divider {
  width: 80%;
  height: 2px;
  background-color: rgb(255, 255, 255);
  border-radius: 1px;
  margin: 2px auto;
}

.property-neighborhood {
  color: white;
  font-weight: bold;
  font-size: 1.2rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
}

.card-bottom {
  width: 100%;
  height: 20%;
  display: flex;
  flex-direction: column;
}

.property-features {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  font-size: 1.2rem;
  color: white;
  font-weight: 500;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
}

.icon-feature svg {
  width: 18px;
  height: 18px;
  color: white;
  vertical-align: middle;
  margin-right: 4px;
}

.property-price {
  flex: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  font-weight: bold;
  color: white;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
}

/* Overlay "Ver más" */
.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  pointer-events: auto; /* ⬅️ Cambiado para permitir clics */
  opacity: 0;
}

.overlay span {
  transform: translateY(400%);
  transition: transform 1s ease;
  color: white;
  text-shadow: 2px 2px 4px black;
  font-size: 1.5rem;
  font-weight: bold;
}

.property-card:hover .overlay {
  opacity: 1;
  transition: none;
}

.property-card:hover .overlay span {
  transform: translateY(0);
}
</style>
