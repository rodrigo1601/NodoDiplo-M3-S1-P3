import express from 'express';

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Hola, Mundo!');
});

//ruta GET con parametro de consulta
//solicitud: http://localhost:3000/profile?edad=25
app.get('/profile', (req, res) => {
    const edad = req.query.edad;
    console.log(`Edad recibida: ${edad}`);
    res.send(`Edad del perfil: ${edad}`);
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

