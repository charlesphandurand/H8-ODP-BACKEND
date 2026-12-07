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


module.exports = {
    findAll
}