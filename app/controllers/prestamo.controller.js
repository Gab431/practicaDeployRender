// Importamos los modelos desde db
const db = require("../models");
const Prestamo = db.prestamos;
const Op = db.Sequelize.Op;

// Crear y guardar un nuevo préstamo
exports.create = (req, res) => {
    if (!req.body.libroId || !req.body.estudianteId || !req.body.fechaPrestamo) {
        res.status(400).send({
            message: "Los campos libro Id, estudiante Id y fecha Prestamo son obligatorios."
        });
        return;
    }

    const prestamo = {
        libroId: req.body.libroId,
        estudianteId: req.body.estudianteId,
        fechaPrestamo: req.body.fechaPrestamo,
        fechaDevolucion: req.body.fechaDevolucion || null
    };

    Prestamo.create(prestamo)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ha currid un error al crear el préstamo."
            });
        });
};

// Obtener todos los préstamos ( estudianteId)
exports.findAll = (req, res) => {
    const estudianteId = req.query.estudianteId;
    const condition = estudianteId ? { estudianteId: estudianteId } : null;

    Prestamo.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ha ocurrido un error al recuperar los préstamos."
            });
        });
};



// Obtener un solo préstamo por ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Prestamo.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `Lo siento no se encontró el préstamo con el  id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al recuperar el préstamo con el id=" + id
            });
        });
};

// Actualizar un préstamo por ID
exports.update = (req, res) => {
    const id = req.params.id;

    Prestamo.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "El préstamo a sido actualizado correctamente."
                });
            } else {
                res.send({
                    message: `No se pudo actualizar el préstamo con el id=${id}. Verifica si existe o si el cuerpo está vacío.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar el préstamo con el id=" + id
            });
        });
};

// Eliminar un préstamo por ID
exports.delete = (req, res) => {
    const id = req.params.id;

    Prestamo.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "El préstamo se a eliminado correctamente."
                });
            } else {
                res.send({
                    message: `Upss no se pudo eliminar el préstamo con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Upss no se pudo eliminar el préstamo con id=" + id
            });
        });
};

// Eliminar todos los préstamos
exports.deleteAll = (req, res) => {
    Prestamo.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} préstamos eliminados correctamente.` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "A caray jeje Ocurrió un error al eliminar todos los préstamos."
            });
        });
};
