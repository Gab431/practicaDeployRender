// usamos la función require para cargar el módulo db.config.js para traer los parámetros preconfigurados de la BD
const dbConfig = require("../config/db.config.js");

// cargamos el módulo sequelize "ORM" para el manejo de las entidades como objetos
const Sequelize = require("sequelize");

// creamos una variable sequelize y la inicializamos como un Objeto Sequelize con la información de la BD
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle,
    ssl: {
      rejectUnauthorized: false
    }
  }
});


// creamos un objeto db
const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Importación de modelos
db.libros = require("./libro.model.js")(sequelize, Sequelize);
db.estudiantes = require("./estudiante.model.js")(sequelize, Sequelize);
db.prestamos = require("./prestamo.model.js")(sequelize, Sequelize);

// Exportamos el objeto db para usarlo en otros archivos
module.exports = db;
