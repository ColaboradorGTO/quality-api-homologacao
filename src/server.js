import './config/axios.js'; // deve ser o primeiro import: define o timeout antes de qualquer axios.create
import app from './app.js';
const PORT = process.env.PORT || 6001;


app.listen(PORT, () => {
  console.log(`Servidor rodando na porta `, PORT);
});
