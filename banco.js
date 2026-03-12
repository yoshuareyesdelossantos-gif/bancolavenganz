const express = require('express');
const fs = require('fs'); 
const app = express();
const PORT = 3000;


app.use(express.json());

let bancos = [];

try {
    const data = fs.readFileSync('./banco.json', 'utf8');
    bancos = JSON.parse(data);
} catch (err) {
    console.error("Error leyendo el archivo banco.json:", err);
}


app.get('/banco', (req, res) => {
    res.json(bancos);
});

app.get('/banco/:id', (req, res) => {
    const banco = bancos.find(b => b.id === parseInt(req.params.id));
    if (!banco) return res.status(404).send('Banco no encontrado');
    res.json(banco);
});

app.get('/banco/:id/personas', (req, res) => {
    const banco = bancos.find(b => b.id === parseInt(req.params.id));
    if (!banco) return res.status(404).send('Banco no encontrado');
    res.json(banco.personas);
});


app.post('/banco', (req, res) => {
    const nuevoBanco = {
        id: bancos.length > 0 ? bancos[bancos.length - 1].id + 1 : 1,
        nombre: req.body.nombre,
        personas: []
    };
    bancos.push(nuevoBanco);
    res.status(201).json(nuevoBanco);
});


app.post('/banco/:id/personas', (req, res) => {
    const banco = bancos.find(b => b.id === parseInt(req.params.id));
    if (!banco) return res.status(404).send('Banco no encontrado');

    const nuevaPersona = {
        id: banco.personas.length > 0 ? banco.personas[banco.personas.length - 1].id + 1 : 1,
        nombre: req.body.nombre
    };
    banco.personas.push(nuevaPersona);
    res.status(201).json(nuevaPersona);
});


app.delete('/banco/:id/personas/:personaId', (req, res) => {
    const banco = bancos.find(b => b.id === parseInt(req.params.id));
    if (!banco) return res.status(404).send('Banco no encontrado');

    const index = banco.personas.findIndex(p => p.id === parseInt(req.params.personaId));
    if (index === -1) return res.status(404).send('Persona no encontrada');

    const personaEliminada = banco.personas.splice(index, 1);
    res.json(personaEliminada[0]);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
