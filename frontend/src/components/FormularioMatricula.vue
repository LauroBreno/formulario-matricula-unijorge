<template>
  <div class="app-container">     
    <div class="logo-wrapper">
      <img src="../assets/logoUnijorge.png" alt="Logo Unijorge" class="logo">
    </div>
    <h1>Matrícula de Aluno</h1>
    
    <form @submit.prevent="realizarMatricula">
        <div class="campo">
          <input type="text" v-model="aluno.nome" id="nome" required placeholder=" ">
          <label for="nome">Nome Completo</label>
        </div>

        <div class="campo">
        <input type="email" v-model="aluno.email" id="email" required placeholder=" ">
        <label for="email">E-mail</label>
      </div>

      <div class="campo">
        <select v-model="aluno.cursoId" id="curso" required>
          <option value="" disabled selected hidden></option>
          <option v-for="curso in cursos" :key="curso.id" :value="curso.id">
            {{ curso.nome }}
          </option>
        </select>
        <label for="curso">Selecione o Curso</label>
        </div>

      <button type="submit" :disabled="!formularioValido" :class="{ 'botao-desativado': !formularioValido }">
        Confirmar Matrícula
      </button>
    </form>

  <transition name="fade">
    <div v-if="mensagem && erro" class="alerta-erro">
      {{ mensagem }}
  </div>
  </transition>

  <transition name="fade">
    <div v-if="mensagem && !erro" class="alerta-sucesso">
      {{ mensagem }}
    </div>
  </transition>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import axios from 'axios';

const aluno = ref({ nome: '', email: '', cursoId: '' });
const cursos = ref([]);
const mensagem = ref('');
const erro = ref(false);
const carregando = ref(false);

const formularioValido = computed(() => {
  const nomeOk = aluno.value.nome && aluno.value.nome.trim().length >= 3;
  const emailOk = aluno.value.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(aluno.value.email);
  const cursoOk = aluno.value.cursoId !== null && aluno.value.cursoId !== '';
  return nomeOk && emailOk && cursoOk;
});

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
    setTimeout(() => {
      mensagem.value = '';
    }, 3000);
  } catch (e) {
    mensagem.value = "Erro ao realizar matrícula. Verifique os dados.";
    erro.value = true;
    setTimeout(() => {
      mensagem.value = '';
    }, 3000);
  } finally {
    carregando.value = false;
  }
};
</script>

<style scoped>
/* Container Centralizado */
.app-container {
  width: 100%;
  max-width: 550px;
  margin: 60px auto;
  padding: 40px;
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* Título com a cor da Unijorge */
h1 {
  color: #003366; /* Azul Marinho Unijorge */
  text-align: center;
  margin-bottom: 40px;
  font-size: 2rem;
  font-weight: bold;
}

.logo-wrapper {
  text-align: center;
  margin-bottom: 20px;
}

.logo {
  max-width: 180px;
  height: auto;
}

.campo {
  margin-bottom: 25px;
  position: relative;
}

/* Posicionamento dos títulos dentro da linha */
.campo label {
  position: absolute;
  top: 10px;
  left: 0;
  color: #666;
  font-size: 18px;
  transition: all 0.3s ease; 
  pointer-events: none;      /* Permite clicar no campo através do texto */
}

/* Efeito de Flutuar */
input:focus ~ label,
input:not(:placeholder-shown) ~ label,
select:focus ~ label,
select:valid ~ label {
  top: -18px;         /* Sobe o texto para cima da linha */
  font-size: 12px;    /* Diminui o tamanho */
  color: #003366;     /* Muda para o Azul */
  font-weight: bold;
}

/* Estilização dos Inputs e Select */
input, select {
  width: 100%;
  padding: 12px 0;
  font-size: 18px;
  border: none;
  border-bottom: 2px solid #ccc;
  outline: none;
  background: transparent;
  transition: border-color 0.3s;
}

/* Quando o usuário clica, a linha fica azul */
input:focus, select:focus {
  border-bottom: 2px solid #003366;
}

/* Botão */
button {
  width: 100%;
  padding: 12px;
  background-color: #003366;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  transition: background-color 0.3s;
  margin-top: 10px;
}

/* Efeito ao passar o mouse: Laranja */
button:hover {
  background-color: #e66012;
}

button:disabled {
  background-color: #ccc !important;
  cursor: not-allowed;
  opacity: 0.7;
}

button.botao-desativado {
  background-color: #ccc !important;
}

/* Mensagens de feedback básicas */
.mensagem {
  margin-top: 20px;
  text-align: center;
  font-weight: 500;
}

/* Estilo dos Alertas Flutuantes */
.alerta-sucesso, .alerta-erro {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 15px 25px;
  border-radius: 8px;
  color: white;
  font-weight: bold;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  z-index: 1000;
}

.alerta-sucesso { background-color: #28a745; }
.alerta-erro { background-color: #dc3545; }

/* Animação Fade (Entrada e Saída) */
.fade-enter-active, .fade-leave-active {
  transition: all 0.5s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

.sucesso { color: #28a745; }
.erro { color: #dc3545; }
</style>