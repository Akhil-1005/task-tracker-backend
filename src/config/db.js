const { Pool } = require("pg");


const pool = new Pool({
    connectionString: process.env.DATABASE_URL, 
    max: 10,
    idleTimeoutMillis: 30000, 
    connectionTimeoutMillis: 2000
})

pool
  .query("SELECT 1")
  .then(() => {
    console.log("PostgreSQL connected successfully");
  })
  .catch((err) => {
    console.error("PostgreSQL connection error", err);
    process.exit(1); // stop app if DB fails
  });

module.exports = pool;


