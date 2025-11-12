<template>
  <div class="layout">
    <header>
      <div class="header-content">
        <div class="mic-button" tabindex="0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="34"
            height="34"
            viewBox="0 0 24 24"
            :fill="micActive ? 'var(--secondary-color)' : 'var(--primary-color)'"
            stroke="white"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"
            ></path>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
            <line x1="12" y1="19" x2="12" y2="23"></line>
            <line x1="8" y1="23" x2="16" y2="23"></line>
          </svg>
        </div>

        <div
          class="theme-wrapper"
          tabindex="0"
          role="button"
          aria-label="Cambiar tema"
          @click="toggleThemeMenu"
        >
          <div class="circles-container" v-if="showCircles">
            <div
              class="circle"
              v-for="(theme, index) in themes"
              :key="index"
              :style="{
                animationDelay: index * 0.2 + 's',
                backgroundColor: theme.primary,
              }"
              @click.stop="applyTheme(theme)"
            ></div>
          </div>

          <div class="theme-button">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="var(--primary-color)"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="3"></circle>
              <path
                d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.09a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
              ></path>
            </svg>
          </div>
        </div>
      </div>
    </header>

    <nav>
      <video
        class="videoHome"
        src="/videos/video2.mp4"
        autoplay
        muted
        loop
        playsinline
      ></video>

      <!-- Hero Content -->
      <div class="hero-content">
       <h1>Tu nuevo comienzo empieza aquí</h1>
         <p>Explora las mejores propiedades y encuentra el lugar perfecto para ti.</p>
        <a href="/vender"><button class="cta-btn">Ver propiedades</button></a>
      </div>

      <div
        class="contmenu"
        :class="{ 'menu-open': menuOpen }"
        ref="contmenuRef"
      >
        <div class="logo">
          <img src="/src/assets/img/logo.png" alt="logo" class="logo-gif" />
        </div>

        <div
          class="menu-toggle"
          @click="toggleMenu"
          :class="{ open: menuOpen }"
          aria-label="Toggle menu"
          role="button"
          tabindex="0"
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul :class="{ active: menuOpen }" class="menu-list">
          <li><router-link to="/" exact-active-class="active-link">Inicio</router-link></li>
          <li><router-link to="/comprar" exact-active-class="active-link">Comprar</router-link></li>
          <li><router-link to="/alquilar" exact-active-class="active-link">Alquilar</router-link></li>
          <li><router-link to="/vender" exact-active-class="active-link">Vender</router-link></li>
          <li><router-link to="/equipo" exact-active-class="active-link">Nuestro Equipo</router-link></li>
          <li><router-link to="/contacto" exact-active-class="active-link">Contacto</router-link></li>
        </ul>
      </div>
    </nav>

    <main tabindex="0">
 <PisosDestacados />
 <ContactaConNosotros/>
 <Conocenos/>
 <Datos/>
 <Opiniones/>
     <Footer />
    </main>
 
  </div>

</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import Footer from "../components/footer/footer.vue";
import PisosDestacados from "../components/home/pisosDestacados.vue";
import ContactaConNosotros from "../components/home/contactaConNosotros.vue";
import Conocenos from "../components/home/conocenos.vue";
import Datos from "../components/home/datos.vue";
import Opiniones from "../components/home/opiniones.vue";
const contmenuRef = ref(null);

const handleScroll = () => {
  const scrollY = window.scrollY || window.pageYOffset;
  if (contmenuRef.value) {
    if (scrollY > 0) {
      contmenuRef.value.classList.add("scrolled");
    } else {
      contmenuRef.value.classList.remove("scrolled");
    }
  }
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);

  const savedTheme = localStorage.getItem("selectedTheme");
  if (savedTheme) {
    try {
      const parsedTheme = JSON.parse(savedTheme);
      applyTheme(parsedTheme);
    } catch (e) {
      applyTheme(themes[0]);
    }
  } else {
    applyTheme(themes[0]);
  }
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});

const menuOpen = ref(false);
const toggleMenu = () => {
  menuOpen.value = !menuOpen.value;
};

const showCircles = ref(false);
const toggleThemeMenu = () => {
  showCircles.value = !showCircles.value;
};

const micActive = ref(false);

const themes = [
  {
    primary: "#437D5A",
    secondary: "#ECF0E6",
    tertiary: "#373D36",
    quaternary: "#373D36",
    backgroundMensajes: "#63786A",
    graphicsColor1: "#9AE3B0",
    graphicsColor2: "#4BC0A7",
  },
  {
    primary: "#2B5380",
    secondary: "#E0E7F3",
    tertiary: "#273652",
    quaternary: "#273652",
    backgroundMensajes: "#506D9B",
    graphicsColor1: "#B5EBFF",
    graphicsColor2: "#4A8CCB",
  },
  {
    background: "linear-gradient(135deg, #A54343 0%, #6B2B2B 100%)",
    primary: "#A54343",
    secondary: "#F5E6E6",
    tertiary: "#6B2B2B",
    quaternary: "#6B2B2B",
    backgroundMensajes: "#8B4B4B",
    graphicsColor1: "#F5A6A6",
    graphicsColor2: "#C26060",
  },
  {
    background: "linear-gradient(135deg, #966FA3 0%, #593B6D 100%)",
    primary: "#966FA3",
    secondary: "#EAE0F0",
    tertiary: "#593B6D",
    quaternary: "#593B6D",
    backgroundMensajes: "#7A5B89",
    graphicsColor1: "#F6D1FF",
    graphicsColor2: "#9B84B3",
  },
  {
    background: "linear-gradient(135deg, #2F2F2F 0%, #1B1B1B 100%)",
    primary: "#2F2F2F",
    secondary: "#CCCCCC",
    tertiary: "#1B1B1B",
    quaternary: "#1B1B1B",
    backgroundMensajes: "#3A3A3A",
    graphicsColor1: "#F2F2F2",
    graphicsColor2: "#4A4A4A",
  },
];

const applyTheme = (theme) => {
  const root = document.documentElement;
  root.style.setProperty("--background", theme.background);
  root.style.setProperty("--primary-color", theme.primary);
  root.style.setProperty("--secondary-color", theme.secondary);
  root.style.setProperty("--tertiary-color", theme.tertiary);
  root.style.setProperty("--quaternary-color", theme.quaternary);
  root.style.setProperty("--background-mensajes", theme.backgroundMensajes);
  root.style.setProperty("--graphics-color1", theme.graphicsColor1);
  root.style.setProperty("--graphics-color2", theme.graphicsColor2);

  localStorage.setItem("selectedTheme", JSON.stringify(theme));
  showCircles.value = false;
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,100..900&family=Dancing+Script:wght@400..700&family=Lexend+Deca:wght@100..900&family=Pacifico&display=swap");

:global(html),
:global(body) {
  height: 100%;
  margin: 0;
}

.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 80px;
  background-color: var(--primary-color);
  z-index: 20;
  display: flex;
  align-items: center;
}

.header-content {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  box-sizing: border-box;
}

nav {
  margin-top: 80px;
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100vh;
}

nav::after {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4); /* overlay oscuro */
  z-index: 1;
}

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
  background-color: var(--primary-color);
}

.videoHome {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: white;
  z-index: 2;
}

.hero-content h1 {
  font-size: 3rem;
  font-family: "Lexend Deca", sans-serif;
  margin-bottom: 1rem;
}

.hero-content p {
  font-size: 1.5rem;
  margin-bottom: 2rem;
}

.cta-btn {
  padding: 0.8rem 2rem;
  font-size: 1.2rem;
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s;
  border: 3px solid white;
}

.cta-btn:hover {
  background-color: white;
  color: var(--primary-color);
}

main {
  width: 100%;
  height: 500px;
  background-color: white;
}

.mic-button svg,
.theme-button svg {
  cursor: pointer;
}

.menu-list {
  list-style: none;
  display: flex;
  gap: 3rem;
  margin-left: auto;
  margin-right: 10px;
  padding-left: 0;
}

.menu-list li a {
  color: white;
  text-decoration: none;
  font-size: 1.5rem;
  transition: color 0.2s;
  font-family: "Dancing Script", cursive;
}

.menu-list li a:hover {
  color: var(--graphics-color1);
}

.menu-list li {
  border-radius: 5px;
  padding: 10px;
}

.menu-list li a.active-link {
  color: var(--graphics-color1);
  font-weight: bold;
}

.menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 30px;
  height: 22px;
  cursor: pointer;
  margin-left: 1rem;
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

.menu-toggle.open span:nth-child(2) {
  opacity: 0;
}

.menu-toggle.open span:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

.logo-gif {
  height: 110px;
  margin-left: 20px;
}

.theme-wrapper {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.circles-container {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-right: 10px;
}

.circle {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid white;
  cursor: pointer;
  animation: fadeInUp 0.4s ease forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 1024px) {
  header {
    width: 100%;
    height: 80px;
  }
  .menu-list {
    position: fixed;
    top: 164px;
    gap: 2rem;
    background-color: var(--primary-color);
    width: 100%;
    height: calc(100vh);
    flex-direction: column;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    z-index: 30;
    padding-top: 25px;
  }

  .menu-list.active {
    transform: translateX(0);
    margin-left: -16px;
  }

  .menu-list li {
    display: flex;
    align-items: center;
    height: 25px;
  }

  .menu-toggle {
    display: flex;
  }
  .logo-gif {
    height: 60px;
    margin-left: 0;
  }
  .contmenu {
    justify-content: space-between;
    padding: 0 1rem;
    height: 100px;
  }
  .contmenu.menu-open {
    background-color: var(--primary-color);
    transition: background-color 0.3s ease;
  }
}
</style>
