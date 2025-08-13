// Importamos los modelos desde db
const db = require("../models");
const Libro = db.libros;
const Op = db.Sequelize.Op;

// Crear y guardar un nuevo Libro
exports.create = (req, res) => {
    if (!req.body.titulo) {
        res.status(400).send({
            message: "El título no puede estar vacío."
        });
        return;
    }

    
    const libro = {
        titulo: req.body.titulo,
        autor: req.body.autor,
        anioPublicacion: req.body.anioPublicacion,
        genero: req.body.genero,
        disponible: req.body.disponible !== undefined ? req.body.disponible : true
    };

    Libro.create(libro)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear el Libro."
            });
        });
};

// Obtener todos los libros (con filtro opcional por título)
exports.findAll = (req, res) => {
    const titulo = req.query.titulo;
    const condition = titulo ? { titulo: { [Op.iLike]: `%${titulo}%` } } : null;

    Libro.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al recuperar los libros."
            });
        });
};

// Obtener un solo libro por ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Libro.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `No se encontró el Libro con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al recuperar el Libro con id=" + id
            });
        });
};

// Actualizar un libro por ID
exports.update = (req, res) => {
    const id = req.params.id;

    Libro.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Libro actualizado correctamente."
                });
            } else {
                res.send({
                    message: `No se pudo actualizar el Libro con id=${id}. Verifica si existe o si el cuerpo está vacío.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar el Libro con id=" + id
            });
        });
};

// Eliminar un libro por ID
exports.delete = (req, res) => {
    const id = req.params.id;

    Libro.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Libro eliminado correctamente."
                });
            } else {
                res.send({
                    message: `No se pudo eliminar el Libro con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "No se pudo eliminar el Libro con id=" + id
            });
        });
};

// Eliminar todos los libros
exports.deleteAll = (req, res) => {
    Libro.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} libros eliminados correctamente.` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Ocurrió un error al eliminar todos los libros."
            });
        });
};

// Obtener todos los libros disponibles (disponible = true)
exports.findAllDisponibles = (req, res) => {
    Libro.findAll({ where: { disponible: true } })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Ocurrió un error al recuperar libros disponibles."
            });
        });
};
