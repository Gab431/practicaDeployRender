// Importamos el módulo express
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));

// parse requests of content-type - application/json
app.use(bodyParser.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: true }));

// Importamos la base de datos y sincronizamos
const db = require("./app/models");
db.sequelize.sync(); // Sin borrar la base de datos



// Ruta de prueba
app.get("/", (req, res) => {
  res.json({ message: "UMG Web Application - Biblioteca" });
});

// Importamos las rutas para libros, estudiantes y préstamos
require("./app/routes/libro.routes.js")(app);
require("./app/routes/estudiante.routes.js")(app);
require("./app/routes/prestamo.routes.js")(app);

// Configuramos el puerto
const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}.`);
});

