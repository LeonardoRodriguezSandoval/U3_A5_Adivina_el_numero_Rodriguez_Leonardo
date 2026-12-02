import { Router } from "express";

const PartidasRouter = Router();

const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

let siguienteId = 3;

PartidasRouter.get("/", (req, res) => {
    res.status(200).json(partidas);
});

PartidasRouter.post("/", (req, res) => {
    const { jugador } = req.body;

    if (typeof jugador !== "string" || jugador.trim() === "") {
        return res.status(400).json({ error: "El jugador es obligatorio" });
    }

    const partida = {
        id: siguienteId,
        jugador: jugador,
        numeroSecreto: Math.floor(Math.random() * 10) + 1,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };

    siguienteId++;
    partidas.push(partida);

    res.status(200).json({ message: "Partida registrada correctamente", id: partida.id });
});

PartidasRouter.patch("/:id/adivinar", (req, res) => {
    const id = parseInt(req.params.id);
    const { numero } = req.body;

    if (isNaN(id)) {
        return res.status(400).json({ error: "El id debe ser un número" });
    }
    if (!Number.isInteger(numero) || numero < 1 || numero > 10) {
        return res.status(400).json({ error: "El número debe ser un entero entre 1 y 10" });
    }

    const partida = partidas.find(partida => partida.id === id);

    if (!partida) {
        return res.status(400).json({ error: "Partida no encontrada" });
    }
    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ error: "La partida ya finalizó" });
    }

    partida.intentos++;

    if (numero < partida.numeroSecreto) {
        return res.json({ message: "El número secreto es mayor" });
    }
    if (numero > partida.numeroSecreto) {
        return res.json({ message: "El número secreto es menor" });
    }

    partida.estado = "FINALIZADA";
    partida.ganado = true;

    res.json({ message: "¡Adivinaste el número!", intentos: partida.intentos });
});

export default PartidasRouter;
