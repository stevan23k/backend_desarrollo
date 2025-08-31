import express from "express"
const app = express()

app.get("/", (req, res) => {
    res.send("hola mundo")
})

app.get("/saludar/:nombre", (req, res) => {
    const {nombre} = req.params
    res.send(`hola ${nombre}`)
})

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

