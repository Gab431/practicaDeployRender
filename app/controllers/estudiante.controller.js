// Importamos los modelos desde db
const db = require("../models");
const Estudiante = db.estudiantes;
const Op = db.Sequelize.Op;

// Crear y guardar un nuevo Estudiante
exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({
            message: "El nombre no puede estar vacío."
        });
        return;
    }

    
    const estudiante = {
        nombre: req.body.nombre,
        carnet: req.body.carnet,
        correo: req.body.correo
    };

    Estudiante.create(estudiante)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear el Estudiante."
            });
        });
};

// Obtener todos los estudiantes (con filtro opcional por nombre)
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    const condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Estudiante.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al recuperar los estudiantes."
            });
        });
};

// Obtener un solo Estudiante por ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Estudiante.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `No se encontró el Estudiante con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al recuperar el Estudiante con id=" + id
            });
        });
};

// Actualizar un Estudiante por ID
exports.update = (req, res) => {
    const id = req.params.id;

    Estudiante.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Estudiante actualizado correctamente."
                });
            } else {
                res.send({
                    message: `No se pudo actualizar el Estudiante con id=${id}. Verifica si existe o si el cuerpo está vacío.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar el Estudiante con id=" + id
            });
        });
};

// Eliminar un Estudiante por ID
exports.delete = (req, res) => {
    const id = req.params.id;

    Estudiante.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Estudiante eliminado correctamente."
                });
            } else {
                res.send({
                    message: `No se pudo eliminar el Estudiante con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "No se pudo eliminar el Estudiante con id=" + id
            });
        });
};

// Eliminar todos los estudiantes
exports.deleteAll = (req, res) => {
    Estudiante.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} estudiantes eliminados correctamente.` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Ocurrió un error al eliminar todos los estudiantes."
            });
        });
};
