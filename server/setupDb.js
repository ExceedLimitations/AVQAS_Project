import pg from 'pg';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config();

const { Client } = pg;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const config = {
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
};

async function setup() {
    // 1. Connect to default 'postgres' db to create new db
    const rootClient = new Client({ ...config, database: 'postgres' });

    try {
        await rootClient.connect();
        console.log("Connected to 'postgres' database.");

        const dbName = process.env.DB_NAME || 'sincity';

        // Check if db exists
        const res = await rootClient.query(`SELECT 1 FROM pg_database WHERE datname = $1`, [dbName]);
        if (res.rowCount === 0) {
            console.log(`Creating database '${dbName}'...`);
            await rootClient.query(`CREATE DATABASE "${dbName}"`);
            console.log("Database created.");
        } else {
            console.log(`Database '${dbName}' already exists.`);
        }
    } catch (err) {
        console.error("Error creating database:", err);
        process.exit(1);
    } finally {
        await rootClient.end();
    }

    // 2. Connect to the new database and run schema
    const dbClient = new Client({ ...config, database: process.env.DB_NAME || 'sincity' });

    try {
        await dbClient.connect();
        console.log(`Connected to '${process.env.DB_NAME || 'sincity'}' database.`);

        const schemaPath = path.join(__dirname, 'schema.sql');
        const schemaSql = fs.readFileSync(schemaPath, 'utf8');

        console.log("Running schema...");
        await dbClient.query(schemaSql);
        console.log("Schema applied successfully.");

        console.log("Setup complete! You can now restart the backend.");
    } catch (err) {
        console.error("Error applying schema:", err);
    } finally {
        await dbClient.end();
    }
}

setup();
