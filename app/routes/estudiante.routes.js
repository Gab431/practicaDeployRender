module.exports = app => {
  const estudianteController = require("../controllers/estudiante.controller.js");

  const router = require("express").Router();

  // Crear un nuevo estudiante
  router.post("/", estudianteController.create);

  // Obtener todos los estudiantes
  router.get("/", estudianteController.findAll);

  // Obtener un estudiante por ID
  router.get("/:id", estudianteController.findOne);

  // Actualizar un estudiante por ID
  router.put("/:id", estudianteController.update);

  // Eliminar un estudiante por ID
  router.delete("/:id", estudianteController.delete);

  // Eliminar todos los estudiantes
  router.delete("/", estudianteController.deleteAll);

  app.use("/api/estudiantes", router);
};

