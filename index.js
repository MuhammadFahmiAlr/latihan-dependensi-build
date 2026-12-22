const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Layanan Standarisasi Coding - Minggu 13',
    author: 'Muhammad Fahmi Al Rosyid (E41250491)',
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server berjalan pada port ${PORT}`);
  });
}

module.exports = app;
