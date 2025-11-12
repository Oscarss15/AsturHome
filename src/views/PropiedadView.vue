<template>
  <div class="layout">
    <header>
      <div class="header-content">
        <div class="mic-button"  tabindex="0">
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
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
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
 <NavMenu
      imgSrc="/img/propiedad/casa.jpg"
      altText="Propiedad"
      title="CALLE MANUEL HEVIA CARRILES"
      description="La Calzada / Gijón"
      @scroll-to-main="scrollToMain"
    />
   
    <main ref="mainSection">

<PrecioPropiedad/>
<infoPropiedad/>
<CarruselPropiedad/>
<Descripcion/>
<Mapa/>
<Footer/>

  
  
</main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";



import CarruselPropiedad from "../components/propiedad/carruselPropiedad.vue";
import PrecioPropiedad from "../components/propiedad/precioPropiedad.vue";
import NavMenu from '../components/nav/navMenu.vue';
import infoPropiedad from "../components/propiedad/infoPropiedad.vue";
import Descripcion from "../components/propiedad/descripcion.vue";
import Mapa from "../components/propiedad/mapa.vue";
import Footer from '../components/footer/footer.vue';




const contmenuRef = ref(null);
const mainSection = ref(null);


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

// Temas
const themes = [
  {
    primary: "#437D5A",
    secondary: "#ECF0E6",
    tertiary: "#373D36",
    quaternary: "#373D36",
    backgroundMensajes: "#63786A",
    graphicsColor1: "#72DB9E",
    graphicsColor2: "#4BC0A7",
  },
  {
    primary: "#2B5380",
    secondary: "#E0E7F3",
    tertiary: "#273652",
    quaternary: "#273652",
    backgroundMensajes: "#506D9B",
    graphicsColor1: "#589DD8",
    graphicsColor2: "#4A8CCB",
  },
  {
    background: "linear-gradient(135deg, #A54343 0%, #6B2B2B 100%)",
    primary: "#A54343",
    secondary: "#F5E6E6",
    tertiary: "#6B2B2B",
    quaternary: "#6B2B2B",
    backgroundMensajes: "#8B4B4B",
    graphicsColor1: "#D97373",
    graphicsColor2: "#C26060",
  },
  {
    background: "linear-gradient(135deg, #966FA3 0%, #593B6D 100%)",
    primary: "#966FA3",
    secondary: "#EAE0F0",
    tertiary: "#593B6D",
    quaternary: "#593B6D",
    backgroundMensajes: "#7A5B89",
    graphicsColor1: "#B89ACC",
    graphicsColor2: "#9B84B3",
  },
  {
    background: "linear-gradient(135deg, #2F2F2F 0%, #1B1B1B 100%)",
    primary: "#2F2F2F",
    secondary: "#CCCCCC",
    tertiary: "#1B1B1B",
    quaternary: "#1B1B1B",
    backgroundMensajes: "#3A3A3A",
    graphicsColor1: "#6F6F6F",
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


const scrollToMain = () => {
  if (!mainSection.value) return;

  const headerOffset = 80; 
  const elementPosition = mainSection.value.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

  const start = window.pageYOffset;
  const distance = offsetPosition - start;
  const duration = 500; 
  let startTime = null;

  const animateScroll = (currentTime) => {
    if (!startTime) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);

   
    const ease = progress < 0.5
      ? 2 * progress * progress
      : -1 + (4 - 2 * progress) * progress;

    window.scrollTo(0, start + distance * ease);

    if (timeElapsed < duration) {
      requestAnimationFrame(animateScroll);
    }
  };

  requestAnimationFrame(animateScroll);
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
  background-color: white;
  overflow: hidden;
}

.imgEquipo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}


nav::after {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1;
}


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

.arrow-down:hover {
  transform: scale(1.2);
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(10px);
  }
  60% {
    transform: translateY(5px);
  }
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

main {
  width: 100%;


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
@media only screen and (max-width: 768px) {
  .welcome-overlay h1 {
  font-size: 2.3rem;

}
}
</style>
