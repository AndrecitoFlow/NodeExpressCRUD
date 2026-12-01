import {Router} from "express";
//instancia del router
const tareasRouter = Router();

// vamos a devolver jason
// recibir datos por parametros de la url
// recibir datos por el body

//simulacion de una base de datos
const listaTareas = [
    {id: 1, nombre: "Tarea 1", completada: false}
];
let contadorId = 2;

// servicios
tareasRouter.get("/", (req, res) => {
    return res.status(200) //configuracion del estado de la peticion con status y con .json lo mandamos en fomato json
        .json(listaTareas);
});

tareasRouter.patch("/:id", (req, res) => {
    // con rqe.params se encarga de sacar los datos de la ruta
    const idParam = req.params.id;

    // desestructurscion del objeto, saca los datos del objeto en constantes independientes
    const {nombre, completada} = req.body; //.dovy para sacar los datos del cuerpo de la peticion

    //validar los datos
    if (!nombre || typeof nombre !== "string" || nombre.trim().length === 0) {
        return res.status(400).json({mensaje: "Debes proporcionar un nombre valido"});
    }

    if (typeof completada !== "boolean") {
        return res.status(400).json({mensaje: "El campo completada debe ser verdadero o falso"});
    }

    // == equivalencia abstracta, solo ve los valores y no el tipo de dato
    // === es mas estricto, es qeuivalente al exactamente igual, con el tipo de dato y el dato

    if (!idParam || isNaN(Number(idParam))) {
        return res.status(400).json({mensaje: "Se requiere un id numerico valido"});
    }
    /*
    console.log(id,nombre,completada)

    res.send("servicio funcado")
    */
    //logica de negocio del servicio
    const tareaEncontrada = listaTareas.find(item => item.id === Number(idParam)); // el . find lo que hace es encontrar el id que se escribio

    if (!tareaEncontrada) {
        return res.status(404).json({mensaje: "No se encontro ninguna tarea con ese id"});
    }

    // en caso de exista se actualiza el objeto que esta en el arreglo
    tareaEncontrada.nombre = nombre.trim();
    tareaEncontrada.completada = completada;

    return res.status(200).json(tareaEncontrada);
});

tareasRouter.get("/:id", (req, res) => {
    const idNumero = Number(req.params.id);

    if (Number.isNaN(idNumero)) {
        return res.status(400).json({mensaje: "El identificador debe ser un valor numerico"});
    }

    const tareaEncontrada = listaTareas.find(item => item.id === idNumero);

    if (!tareaEncontrada) {
        return res.status(404).json({mensaje: "No se encontro la tarea solicitada"});
    }

    return res.status(200).json(tareaEncontrada);
});

tareasRouter.post("/", (req, res) => {
    const {nombre} = req.body;

    if (!nombre || typeof nombre !== "string" || nombre.trim().length === 0) {
        return res.status(400).json({mensaje: "El nombre de la tarea es obligatorio"});
    }

    const registroNuevo = {
        id: contadorId++,
        nombre: nombre.trim(),
        completada: false
    };

    listaTareas.push(registroNuevo);

    return res.status(201).json(registroNuevo);
});

tareasRouter.delete("/:id", (req, res) => {
    const idNumero = Number(req.params.id);

    if (Number.isNaN(idNumero)) {
        return res.status(400).json({mensaje: "El identificador debe ser un valor numerico"});
    }

    const indice = listaTareas.findIndex(item => item.id === idNumero);

    if (indice === -1) {
        return res.status(404).json({mensaje: "No existe una tarea con ese identificador"});
    }

    const [tareaBorrada] = listaTareas.splice(indice, 1);

    return res.status(200).json(tareaBorrada);
});

export default tareasRouter;