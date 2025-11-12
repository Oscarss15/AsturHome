import { createRouter, createWebHistory } from "vue-router";

// Importa tus vistas
import HomeView from "../views/HomeView.vue";
import NuestroEquipoView from "../views/NuestroEquipoView.vue";
import ContactoView from "../views/ContactoView.vue";
import AlquilarView from "../views/AlquilarView.vue";
import VenderView from "../views/VenderView.vue";
import ComprarView from "../views/ComprarView.vue";
import PropiedadView from "../views/PropiedadView.vue"; // ⬅️ IMPORTANTE

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/equipo",
    name: "equipo",
    component: NuestroEquipoView,
  },
  {
    path: "/contacto",
    name: "contacto",
    component: ContactoView,
  },
  {
    path: "/alquilar",
    name: "alquilar",
    component: AlquilarView,
  },
  {
    path: "/vender",
    name: "vender",
    component: VenderView,
  },
  {
    path: "/comprar",
    name: "comprar",
    component: ComprarView,
  },
  {
    path: "/propiedad/:id", // ⬅️ Ruta dinámica
    name: "Propiedad",
    component: PropiedadView,
    props: true, // ⬅️ Permite recibir `id` como prop en la vista
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    return { top: 0 };
  },
});

export default router;
