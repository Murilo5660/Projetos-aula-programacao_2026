import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rotas from './routes/rotas.js';
import morgan from 'morgan';
const app = express();
const porta = process.env.PORT

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

app.use('/formSugestao', rotas);

app.listen(porta, () => console.log(`Servidor rodando em http://localhost:${porta}`));