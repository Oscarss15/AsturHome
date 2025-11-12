<template>
  <div class="filtro-completo">
    <!-- Texto introductorio -->
    <p class="intro-text">
      Busca la propiedad ideal filtrando por ciudad o usa los filtros avanzados para más opciones.
    </p>

    <!-- Filtro principal: ciudad -->
    <div class="filtro-item">
      <label for="zona">Ciudad / Zona</label>
      <input type="text" id="zona" v-model="filtro.zona" placeholder="Ej: Gijón" class="ciudad-input"/>
    </div>

    <!-- Botón para mostrar/ocultar filtros adicionales -->
    <button class="toggle-filtros" @click="mostrarFiltros = !mostrarFiltros">
      {{ mostrarFiltros ? 'Ocultar filtros' : 'Busqueda Avanzada' }}
    </button>

    <!-- Filtros avanzados -->
    <transition name="slide-fade">
      <div v-if="mostrarFiltros" class="filtros-avanzados">
        <div class="filtros-contenedor">
          <!-- Tipo de propiedad -->
          <div class="filtro-item">
            <label for="tipo">Tipo de propiedad</label>
            <select id="tipo" v-model="filtro.tipo">
              <option value="">Cualquiera</option>
              <option value="casa">Casa</option>
              <option value="piso">Piso</option>
              <option value="chalet">Chalet</option>
              <option value="oficina">Oficina</option>
              <option value="trastero">Trastero</option>
              <option value="plaza-garaje">Plaza de garaje</option>
            </select>
          </div>

          <!-- Precio -->
          <div class="filtro-item">
            <label>Precio (€)</label>
            <div class="min-max">
              <input type="number" v-model.number="filtro.precioMin" placeholder="Mín" />
              <span>-</span>
              <input type="number" v-model.number="filtro.precioMax" placeholder="Máx" />
            </div>
          </div>

          <!-- Habitaciones -->
          <div class="filtro-item">
            <label>Habitaciones</label>
            <div class="min-max">
              <input type="number" v-model.number="filtro.habitacionesMin" placeholder="Mín" />
              <span>-</span>
              <input type="number" v-model.number="filtro.habitacionesMax" placeholder="Máx" />
            </div>
          </div>

          <!-- Baños -->
          <div class="filtro-item">
            <label>Baños</label>
            <div class="min-max">
              <input type="number" v-model.number="filtro.banosMin" placeholder="Mín" />
              <span>-</span>
              <input type="number" v-model.number="filtro.banosMax" placeholder="Máx" />
            </div>
          </div>

          <!-- Superficie -->
          <div class="filtro-item">
            <label>Superficie (m²)</label>
            <div class="min-max">
              <input type="number" v-model.number="filtro.superficieMin" placeholder="Mín" />
              <span>-</span>
              <input type="number" v-model.number="filtro.superficieMax" placeholder="Máx" />
            </div>
          </div>

          <!-- Parking -->
          <div class="filtro-item">
            <label for="parking">Parking</label>
            <select id="parking" v-model="filtro.parking">
              <option value="">Cualquiera</option>
              <option value="si">Sí</option>
              <option value="no">No</option>
            </select>
          </div>
        </div>

        <!-- Botón aplicar filtro -->
        <button @click="aplicarFiltro" class="btn-aplicar">Aplicar filtro</button>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';

const filtro = reactive({
  zona: '',
  precioMin: null,
  precioMax: null,
  habitacionesMin: null,
  habitacionesMax: null,
  banosMin: null,
  banosMax: null,
  superficieMin: null,
  superficieMax: null,
  parking: '',
  tipo: '',
});

const emit = defineEmits(['update:filtro']);
const mostrarFiltros = ref(false);

const aplicarFiltro = () => {
  emit('update:filtro', { ...filtro });
};
</script>

<style scoped>
.filtro-completo {
  padding: 20px;
  background-color: var(--secondary-color);
  color: var(--tertiary-color);

  font-family: "Lexend Deca", sans-serif;
}

.intro-text {
  text-align: center;
  font-weight: bold;
  font-size: 2rem;
  margin-bottom: 40px;
  margin-top: 50px;
}

.filtro-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 25px;
  text-align: center;
}

.filtro-item label {
  font-weight: bold;
  margin-bottom: 8px;
  font-size: 20px;
}


.ciudad-input {
  padding: 6px 10px;
  border-radius: 10px;
  border: 1px solid #ccc;
  text-align: center;
  width: 180px;
  height: 25px;
}


.min-max {
  display: flex;
  align-items: center;
  gap: 8px;
}

.min-max input {
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
  width: 100px;
  text-align: center;
  transition: all 0.2s;
}

.min-max input:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 5px rgba(67, 125, 90, 0.5);
}

.min-max span {
  font-weight: bold;
}

.filtros-contenedor {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  justify-content: center;
  padding: 15px;
  border: 2px solid var(--primary-color);
  border-radius: 12px;
  background-color: #f9f9f9;
  box-shadow: 0 3px 10px rgba(0,0,0,0.1);
}

.filtro-item select {
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
  text-align: center;
  width: 120px;
  transition: all 0.2s;
}

.filtro-item select:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 5px rgba(67, 125, 90, 0.5);
}
.toggle-filtros {
  background-color: var(--primary-color);
  color: white;
  border: none;
  padding: 15px 30px; /* Más grande */
  border-radius: 10px;
  cursor: pointer;
  font-weight: bold;
  font-size: 1.5rem; /* Más grande */
  display: block;
  margin: 20px auto; /* Centrado y separación */
  transition: background-color 0.2s, transform 0.2s;
}

.toggle-filtros:hover {
  background-color: var(--graphics-color1);
  transform: scale(1.05); /* Le da un efecto de “pop” al pasar el ratón */
}
.toggle-filtros,
.btn-aplicar {
  background-color: var(--primary-color);
  color: white;
  border: none;
  padding: 15px 30px; /* Tamaño mayor */
  border-radius: 10px;
  cursor: pointer;
  font-weight: bold;
  font-size: 1.5rem; /* Tamaño de fuente más grande */
  display: block;
  margin: 20px auto; /* Centrado y separación */
  transition: background-color 0.2s, transform 0.2s;
}

.toggle-filtros:hover,
.btn-aplicar:hover {
  background-color: var(--graphics-color1);
  transform: scale(1.05); /* Efecto “pop” al pasar el cursor */
}
/* Animación del desplegado */
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  max-height: 0;
  opacity: 0;
  overflow: hidden;
}

.slide-fade-enter-to,
.slide-fade-leave-from {
  max-height: 1000px;
  opacity: 1;
  overflow: hidden;
}

/* Responsive */
@media (max-width: 1024px) {
  .filtros-contenedor {
    flex-direction: column;
    align-items: center;
  }
}
@media (max-width: 768px) {
  .filtros-contenedor {
    flex-direction: column;
    align-items: center;
    gap: 15px; /* Reducimos gap */
  }

  .filtro-item {
    margin-bottom: 10px; /* Menos espacio vertical entre filtros */
  }
}
</style>
