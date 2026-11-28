
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    projeto: "EDSON VYRON API",
    versao: "1.0.0",
    criador: "Edson Irchate (Edson Vyron)",
    status: "online"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    mensagem: "EDSON VYRON API funcionando!",
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`EDSON VYRON API running on port ${PORT}`);
});
