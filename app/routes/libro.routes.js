module.exports = app => {
    const libros = require("../controllers/libro.controller.js");
    var router = require("express").Router();

    // Crear nuevo libro
    router.post("/create", libros.create);

    // Obtener todos los libros
    router.get("/", libros.findAll);

    // Obtener libros disponibles
    router.get("/disponibles", libros.findAllDisponibles);

    // Obtener un libro por id
    router.get("/:id", libros.findOne);

    // Actualizar un libro
    router.put("/update/:id", libros.update);

    // Eliminar un libro
    router.delete("/delete/:id", libros.delete);

    // Eliminar todos los libros
    router.delete("/delete", libros.deleteAll);

    app.use("/api/libro", router);
};

