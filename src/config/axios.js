import axios from 'axios';

// Timeout padrão para todas as chamadas axios que não definem um próprio.
// Precisa ficar abaixo do limite de 300s da Vercel, para devolvermos um erro controlado antes de a função ser encerrada.
// Instâncias criadas com axios.create({ timeout }) e chamadas com { timeout } na config mantêm o valor delas.
axios.defaults.timeout = 100000;
