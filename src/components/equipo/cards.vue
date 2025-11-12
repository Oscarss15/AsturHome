<template>
  <div class="cards-container"  tabindex="0">
    <Card
      v-for="(t, i) in trabajadores"
      :key="i"
      :nombre="t.nombre"
      :cargo="t.cargo"
      :foto="t.foto"
      :sobreMi="t.sobreMi"
    />
  </div>
</template>

<script setup>
import Card from './card.vue';

const trabajadores = [
  { 
    nombre: "Juan Pérez", 
    cargo: "Agente inmobiliario", 
    foto: "/public/img/equipo/equipo1.png",
    sobreMi: "Me especializo en el alquiler de propiedades, ayudando a las personas a encontrar el hogar perfecto. Escucho atentamente las necesidades de cada cliente y muestro opciones que se adapten a su estilo de vida. Me aseguro de que todo el proceso sea claro y eficiente, manteniendo la comunicación constante para que se sientan tranquilos y confiados en cada paso. Mi objetivo es que cada experiencia de alquiler sea positiva, sencilla y sin estrés, generando confianza y satisfacción para todos." 
  },
  { 
    nombre: "Ana Gómez", 
    cargo: "Asesora de ventas", 
    foto: "/public/img/equipo/equipo2.png",
    sobreMi: "Me dedico a la compra y venta de propiedades y disfruto ayudando a mis clientes a tomar decisiones acertadas y seguras. Escucho atentamente sus necesidades y les ofrezco estrategias y consejos que faciliten el proceso. Cada operación la gestiono con transparencia y profesionalismo, asegurándome de que compradores y vendedores queden satisfechos. Me esfuerzo por que cada transacción sea eficiente, clara y exitosa, generando confianza y resultados positivos." 
  },
  { 
    nombre: "Luis Martínez", 
    cargo: "Soporte Administrativo", 
    foto: "/public/img/equipo/equipo3.png",
    sobreMi: "Mi trabajo consiste en coordinar las operaciones internas de la inmobiliaria para que el equipo pueda enfocarse en atender a los clientes eficientemente. Me encargo de la gestión de documentos, la organización de procesos y la atención de consultas, asegurando que todo funcione sin contratiempos. Me esfuerzo por mantener todo en orden y optimizar los procedimientos para que cada cliente reciba el mejor servicio, garantizando que el equipo trabaje claro y organizado." 
  },
];

</script>

<style scoped>
.cards-container {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 2rem; 
  padding: 2rem 1rem;
}

</style>
