import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
app.use(express.json());

app.use(cors({
    origin: "http://localhost:4200",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false
}));

mongoose.connect(process.env.MONGODB_URI, {dbName: 'GestaoFinanceira'})
.then(() => console.log("Conectado ao MongoDB"))
.catch(err => console.error("Erro na conexão:", err.message))

const financasSchema = new mongoose.Schema({
    titulo: {type: String, required: true, trim: true},
    entradaDinheiro: {type: Boolean, required: true},
    data: {type: Date, required: true},
    tipo: {type: String, required: true, trim: true},
    valor: {type: Number, required: true}
}, {collection: 'Financas', timestamps: true, });

const Financa = mongoose.model('Financa', financasSchema, 'Financas');

app.get('/', (req, res) => res.json({msg: "API rodando"}));

app.listen(process.env.PORT, () =>
    console.log(`Servidor rodando em porta ${process.env.PORT}`)
);

//CRUD (obs: faltou a implementação do put)

app.post('/financas', async (req, res) => {
    const financa = await Financa.create(req.body);
    res.status(201).json(financa);
})

app.get("/financas", async (req, res) => {
    const financa = await Financa.find();
    res.json(financa);
})

app.delete('/financas/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ err: "ID inválido"})
        }
        const financa = await Financa.findByIdAndDelete(req.params.id);
        if (!financa) return res.status(400).json({error: "Despesa não encotrada"});
        res.json({ok: true});

    } catch (err) {
        res.status(500).json({error: err.message});
    }
});

