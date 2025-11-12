<template>
  <nav class="hero-nav">
    <!-- Imagen de fondo -->
    <img class="imgEquipo" :src="imgSrc" :alt="altText" />

    <!-- Overlay con mensaje de bienvenida -->
    <div class="welcome-overlay">
      <h1>{{ title }}</h1>
      <p>{{ description }}</p>

      <!-- Flecha animada -->
      <button
        v-if="showArrow"
        class="arrow-down"
        @click="$emit('scroll-to-main')"
        aria-label="Ir al contenido"
      >
        ↓
      </button>
    </div>

    <!-- Menú -->
    <div
      class="contmenu"
      :class="{ 'menu-open': menuOpen }"
      ref="contmenuRef"
    >
      <div class="header-left">
        <div class="logo">
          <img :src="logoSrc" alt="logo" class="logo-gif" />
        </div>
      </div>

      <div
        class="menu-toggle"
        @click="toggleMenu"
        :class="{ open: menuOpen }"
        aria-label="Toggle menu"
        role="button"
        tabindex="0"
        :aria-expanded="String(menuOpen)"
        @keydown.enter.prevent="toggleMenu"
        @keydown.space.prevent="toggleMenu"
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul :class="{ active: menuOpen }" class="menu-list" id="main-nav">
        <li><router-link to="/" exact-active-class="active-link" @click.native="closeMenu">Inicio</router-link></li>
        <li><router-link to="/comprar" exact-active-class="active-link" @click.native="closeMenu">Comprar</router-link></li>
        <li><router-link to="/alquilar" exact-active-class="active-link" @click.native="closeMenu">Alquilar</router-link></li>
        <li><router-link to="/vender" exact-active-class="active-link" @click.native="closeMenu">Vender</router-link></li>
        <li><router-link to="/equipo" exact-active-class="active-link" @click.native="closeMenu">Nuestro Equipo</router-link></li>
        <li><router-link to="/contacto" exact-active-class="active-link" @click.native="closeMenu">Contacto</router-link></li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const props = defineProps({
  imgSrc: { type: String, required: true },
  altText: { type: String, default: "Imagen hero" },
  title: { type: String, required: true },
  description: { type: String, required: true },
  showArrow: { type: Boolean, default: true },
  logoSrc: { type: String, default: "/src/assets/img/logo.png" },
});

defineEmits(["scroll-to-main"]);

const menuOpen = ref(false);
const contmenuRef = ref(null);

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value;
};
const closeMenu = () => {
  menuOpen.value = false;
};

// Añade/remueve clase 'scrolled' según scroll (como tenías)
const handleScroll = () => {
  const scrollY = window.scrollY || window.pageYOffset;
  if (contmenuRef.value) {
    if (scrollY > 0) contmenuRef.value.classList.add("scrolled");
    else contmenuRef.value.classList.remove("scrolled");
  }
};

onMounted(() => window.addEventListener("scroll", handleScroll));
onUnmounted(() => window.removeEventListener("scroll", handleScroll));
</script>

<style scoped>
/* --- Reutilizo y adapto tu CSS del nav --- */
.hero-nav {
  margin-top: 80px;
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: white;
  overflow: hidden;
}

/* Imagen hero (igual que .imgEquipo que usabas) */
.imgEquipo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* overlay oscuro encima de la imagen */
.hero-nav::after {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1;
}

/* Texto centrado */
.welcome-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: white;
  z-index: 2;
  width: 75%;
}

.welcome-overlay h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  font-family: "Lexend Deca", sans-serif;
  text-shadow: 2px 2px 5px rgba(0,0,0,0.6);
}

.welcome-overlay p {
  font-size: 1.3rem;
  margin-bottom: 1.5rem;
  text-shadow: 1px 1px 4px rgba(0,0,0,0.5);
}

/* Flecha animada */
.arrow-down {
  background: none;
  border: none;
  color: white;
  font-size: 2.5rem;
  cursor: pointer;
  animation: bounce 1.5s infinite;
  transition: transform 0.2s;
  display: block;
  margin-left: auto;
  margin-right: auto;
}
.arrow-down:hover { transform: scale(1.2); }
@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(10px); }
  60% { transform: translateY(5px); }
}

/* contmenu (menu encima de la hero) */
.contmenu {
  position: fixed;
  top: 80px;
  left: 0;
  width: 100%;
  height: 130px;
  background-color: rgba(0, 0, 0, 0.3);
  z-index: 25;
  transition: background-color 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 1rem;
  box-sizing: border-box;
}

.contmenu.scrolled {
  background-color: var(--primary-color, rgba(47,47,47,0.95));
}

/* logo */
.logo-gif {
  height: 110px;
  margin-left: 20px;
}

/* Menú lista (desktop) */
.menu-list {
  list-style: none;
  display: flex;
  gap: 3rem;
  margin-left: auto;
  margin-right: 10px;
  padding-left: 0;
  align-items: center;
}

.menu-list li a {
  color: white;
  text-decoration: none;
  font-size: 1.5rem;
  transition: color 0.2s;
  font-family: "Dancing Script", cursive;
}

.menu-list li a:hover {
  color: var(--graphics-color1, #72DB9E);
}

.menu-list li {
  border-radius: 5px;
  padding: 10px;
}

.menu-list li a.active-link {
  color: var(--graphics-color1, #72DB9E);
  font-weight: bold;
}

/* Toggle hamburguesa (hidden desktop) */
.menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 30px;
  height: 22px;
  cursor: pointer;
  margin-left: 1rem;
  z-index: 30;
}

.menu-toggle span {
  display: block;
  height: 4px;
  background-color: white;
  border-radius: 2px;
  transition: all 0.3s ease;
}

.menu-toggle.open span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}
.menu-toggle.open span:nth-child(2) { opacity: 0; }
.menu-toggle.open span:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

/* Responsive */
@media (max-width: 1024px) {
  .menu-list {
    position: fixed;
    top: 164px;
    gap: 2rem;
    background-color: var(--primary-color, #2F2F2F);
    width: 100%;
    height: calc(100vh);
    flex-direction: column;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    z-index: 30;
       align-items: flex-start;
    padding-top: 25px;
  }

  .menu-list.active { transform: translateX(0); margin-left: -16px; }

  .menu-list li { display:flex; align-items:center; height:25px; }

  .menu-toggle { display: flex; }
  .logo-gif { height: 60px; margin-left: 0; }
  .contmenu { justify-content: space-between; padding: 0 1rem; height: 100px; }
  .contmenu.menu-open { background-color: var(--primary-color, #2F2F2F); }
}

/* reduce heading on small screens */
@media only screen and (max-width: 768px) {
  .welcome-overlay h1 { font-size: 2.3rem; }
}
</style>
