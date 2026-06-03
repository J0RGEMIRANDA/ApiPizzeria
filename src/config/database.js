//const pgPromise = require('pg-promise');
import pgPromise from "pg-promise";
const pgp = pgPromise();
const connectionString = {
    host: 'localhost',
    port: 5433,
    database: 'pizzas',
    user: 'postgres',
    password: 'JMiranda05'
}
//const db = pgp(connectionString);
//module.exports = db;
const db = pgp(connectionString);
export default db;