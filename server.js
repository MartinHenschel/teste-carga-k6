const express = require('express');

const app = express();

app.get('/users', async (req, res) => {

  await new Promise(resolve =>
    setTimeout(resolve, 1000)
  );

  res.json([
    { id: 1, name: 'Martin' }
  ]);
});

app.listen(3000, () => {
  console.log('Servidor rodando');
});