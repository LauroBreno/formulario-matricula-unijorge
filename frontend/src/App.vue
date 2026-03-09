<template>
  <FormularioMatricula />
</template>

<script setup>
import FormularioMatricula from './components/FormularioMatricula.vue'
</script>

<style>
/* Garante que o fundo ocupe 100% da altura da tela */
html, body, #app {
  height: 100%;
  margin: 0;
  padding: 0;
  background-color: #f8f9fa;
}

/* Centralização absoluta usando Flexbox */
#app {
  display: flex;
  justify-content: center; /* Centraliza na horizontal */
  align-items: center;     /* Centraliza na vertical */
}
</style>