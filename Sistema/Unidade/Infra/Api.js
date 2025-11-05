const express = require('express');
const app = express();
const port = 3000;
const router = require('../Infra/Api.js');

app.get('/', (req, res) => {
  res.send(`<h1>Aqui é o Ryan o Babau!</h1>`);
});

app.use('/api', router);

app.listen(port, () => {
  console.log(`🚀 Servidor rodando na porta ${port}`);
});
