//npm init -y (iniciar proyecto)
//npm install express (instalar el framework)
//creamos nuestro comando dev (iniciar nuevo proyecto)
//type: commonJS a module (para modificar el tipo de importacion)
//se creo la carpeta src y dentro index.js
//npm install cors dotenv

//Importamos app
import app from "./app.js";
import "dotenv/config";

const puerto = process.env.PORT || 3000;

//Para inicializar
app.listen(puerto, () => {
    console.log(`Servidor ejecutandose en http://localhost:${puerto}`);
});