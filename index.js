
const express = require('express');
const app = express();
console.log("ARQUIVO CERTO SENDO EXECUTADO");

app.use(express.json());

let tarefas = [
  { id: 1, descricao: 'Estudar Node.js', concluida: false },
  { id: 2, descricao: 'Fazer atividade do Replit', concluida: false }
];

app.get('/', (req, res) => {
    res.send('VERSAO NOVA COM STATUS');
  });

app.get('/tarefas', (req, res) => {
  res.json(tarefas);
});

app.get('/status', (req, res) => {
    res.json({ totalTarefas: tarefas.length });
  });

app.post('/tarefas', (req, res) => {
  const novaTarefa = {
    id: tarefas.length + 1,
    descricao: req.body.descricao,
    concluida: false
  };

  tarefas.push(novaTarefa);
  res.status(201).json(novaTarefa);
});

app.delete('/tarefas/:id', (req, res) => {
  const id = parseInt(req.params.id);
  tarefas = tarefas.filter(t => t.id !== id);
  res.status(204).send();
});

const PORTA = 3000;
app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});