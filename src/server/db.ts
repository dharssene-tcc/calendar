import { sequelize } from "#/config/database";
import { createServerFn } from "@tanstack/react-start";

export const testDatabaseConnection = createServerFn({
    method: "GET",
}).handler(async () => {
    try{
        await sequelize.authenticate()

        return {
            message: 'PostgreSQL connected successfully!',
        }
    } catch(error) {
        console.log('Db connection failed', error);
        throw error
    }
});