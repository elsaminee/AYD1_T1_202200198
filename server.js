const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.json({
    nombre: 'Samuel Nehemias Coyoy Perez',
    carnet: '202200198',
    albumFavorito: 'Linkin Park - Meteora',
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
