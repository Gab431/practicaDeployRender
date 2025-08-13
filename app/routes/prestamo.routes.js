module.exports = app => {
    const prestamos = require("../controllers/prestamo.controller.js");
    var router = require("express").Router();

    // Crear nuevo préstamo
    router.post("/create", prestamos.create);

    // Obtener todos los préstamos
    router.get("/", prestamos.findAll);

    // Obtener un préstamo por ID
    router.get("/:id", prestamos.findOne);

    // Actualizar un préstamo
    router.put("/update/:id", prestamos.update);

    // Eliminar un préstamo
    router.delete("/delete/:id", prestamos.delete);

    // Eliminar todos los préstamos
    router.delete("/delete", prestamos.deleteAll);

    app.use("/api/prestamo", router);
};
