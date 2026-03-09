import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Simulação de banco de dados conforme o TD
const cursos = [
  { id: 1, nome: "Engenharia Química" },
  { id: 2, nome: "Análise e Desenvolvimento de Sistemas" },
  { id: 3, nome: "Engenharia de Software" }
];

// Rota GET /cursos - Retorna a lista de cursos
app.get('/cursos', (req: Request, res: Response) => {
  res.status(200).json(cursos);
});

// Rota POST /matricula - Recebe e valida os dados do aluno
app.post('/matricula', (req: Request, res: Response) => {
  const { nome, email, cursoId } = req.body;

  // Validação: retorna 400 Bad Request se faltar algo (Exigência do TD)
  if (!nome || !email || !cursoId) {
    return res.status(400).json({ message: "Dados incompletos! Preencha tudo." });
  }

  console.log("Matrícula Recebida:", req.body);
  
  // Sucesso: retorna 201 Created (Exigência do TD)
  res.status(201).json({ message: "Matrícula realizada com sucesso!" });
});

// Inicialização do servidor na porta 3000
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server rodando em http://localhost:${PORT}`);
});