// Utilizamos module.exports para exportar objetos para que puedan ser utilizados en otras clases
module.exports = (sequelize, Sequelize) => {
    // Definimos la entidad "libro" con los atributos solicitados
    const Libro = sequelize.define("libro", {
        id: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        titulo: {
            type: Sequelize.STRING
        },
        autor: {
            type: Sequelize.STRING
        },
        anioPublicacion: {
            type: Sequelize.INTEGER
        },
        genero: {
            type: Sequelize.STRING
        },
        disponible: {
            type: Sequelize.BOOLEAN
        }
    });
    return Libro;
};

