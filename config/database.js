require("reflect-metadata");

const { DataSource } = require("typeorm");
const Patient = require("../entities/Patient");

const AppDataSource = new DataSource({
  type: "postgres",

  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,

  entities: [Patient],

  synchronize: true,
  logging: false,
});

module.exports = AppDataSource;
