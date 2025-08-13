module.exports = {
  HOST: "ep-snowy-sun-a43l3sxi-pooler.us-east-1.aws.neon.tech",
  USER: "neondb_owner",
  PASSWORD: "npg_Ojp65BmEnkJX",
  DB: "neondb",
  dialect: "postgres",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
    
  }
};