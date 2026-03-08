<template>
  <div class="app-container">
    <h1>Matrícula de Aluno</h1>
    
    <form @submit.prevent="realizarMatricula">
      <div class="campo">
        <label>Nome Completo:</label>
        <input v-model="aluno.nome" type="text" required placeholder="Digite seu nome">
      </div>

      <div class="campo">
        <label>E-mail:</label>
        <input v-model="aluno.email" type="email" required placeholder="seu@email.com">
      </div>

      <div class="campo">
        <label>Curso:</label>
        <select v-model="aluno.cursoId" required>
          <option value="">Selecione um curso</option>
          <option v-for="curso in cursos" :key="curso.id" :value="curso.id">
            {{ curso.nome }}
          </option>
        </select>
      </div>

      <button type="submit" :disabled="carregando">
        {{ carregando ? 'Enviando...' : 'Confirmar Matrícula' }}
      </button>
    </form>

    <p v-if="mensagem" :class="{ 'erro': erro, 'sucesso': !erro }">{{ mensagem }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const aluno = ref({ nome: '', email: '', cursoId: '' });
const cursos = ref([]);
const mensagem = ref('');
const erro = ref(false);
const carregando = ref(false);

// Busca os cursos no Back-end (Porta 3000)
onMounted(async () => {
  try {
    const response = await axios.get('http://localhost:3000/cursos');
    cursos.value = response.data;
  } catch (e) {
    mensagem.value = "Erro ao carregar lista de cursos.";
    erro.value = true;
  }
});

// Envia a matrícula para o Back-end
const realizarMatricula = async () => {
  carregando.value = true;
  mensagem.value = '';
  try {
    const response = await axios.post('http://localhost:3000/matricula', aluno.value);
    mensagem.value = response.data.message;
    erro.value = false;
    // Limpa o form se der certo
    aluno.value = { nome: '', email: '', cursoId: '' };
  } catch (e) {
    mensagem.value = "Erro ao realizar matrícula. Verifique os dados.";
    erro.value = true;
  } finally {
    carregando.value = false;
  }
};
</script>

<style scoped>
.app-container { max-width: 400px; margin: 50px auto; font-family: sans-serif; }
.campo { margin-bottom: 15px; }
input, select { width: 100%; padding: 8px; margin-top: 5px; }
button { width: 100%; padding: 10px; background-color: #42b983; color: white; border: none; cursor: pointer; }
button:disabled { background-color: #ccc; }
.sucesso { color: green; font-weight: bold; }
.erro { color: red; font-weight: bold; }
</style>