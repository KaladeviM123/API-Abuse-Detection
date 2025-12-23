import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "Kaladevi123@",
  database: "api_security",
  port: 5432
});
