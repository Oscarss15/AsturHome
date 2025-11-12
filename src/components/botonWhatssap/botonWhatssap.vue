<template>
  <div>
    <button 
      v-show="isVisible"
      @click="scrollToTop"
      class="back-to-top"
      tabindex="0"
    >
      ⬆
    </button>

    <a
      href="https://wa.me/34123456789"
      target="_blank"
      rel="noopener"
      class="whatsapp-button"
      tabindex="0"
    >
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
        alt="WhatsApp"
      />
    </a>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isVisible: false
    }
  },
  mounted() {
    window.addEventListener("scroll", this.checkScroll)
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.checkScroll)
  },
  methods: {
    checkScroll() {
      this.isVisible = window.scrollY > 300
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }
}
</script>

<style scoped>
.back-to-top {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: var(--primary-color);
  color: white;
  border: none;
  cursor: pointer;
  font-size: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 8px rgba(0,0,0,0.8);
  transition: background 0.3s ease, opacity 0.3s ease;
  z-index: 10;
}

.back-to-top:hover {
  background: white;
  color: var(--primary-color);
  box-shadow: 0 0 20px color-mix(in srgb, var(--primary-color) 80%, transparent);
}

.whatsapp-button {
  position: fixed;
  bottom: 20px;
  left: 20px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: var(--primary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 8px rgba(0,0,0,0.8);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  z-index: 10;
}

.whatsapp-button:hover {
  transform: scale(1.1);
  box-shadow: 0 0 20px rgba(37, 211, 102, 0.6);
}

.whatsapp-button img {
  width: 35px;
  height: 35px;
}
</style>
