const { connectPool } = require("../db/config/db")

async function  findAll() {
    const connPool = await connectPool()
    const conn = await connPool.getConnection()

    try {
        const dataResult = await conn.execute("SELECT * FROM customers")

        console.log(dataResult, "===> INI APA SIH")

        return dataResult.rows

    } catch (error) {
        console.log(error)
    }finally {
        await conn.close()
    }
}


async function findById(id) {
    const connPool = await connectPool()
    const conn = await connPool.getConnection()

    try {
        const result = await conn.execute(
            `
            SELECT *
            FROM customers
            WHERE id = :id
            `,
            { id }
        );

        return result

    } catch (error) {
        console.log(error)
    }finally {
        await conn.close()
    }
}

module.exports = {
    findAll,
    findById
}