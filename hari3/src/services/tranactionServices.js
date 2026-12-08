const { connectPool } = require("../db/config/db")

async function transferTransaction({idReciver, idSender, nominal}) {
    const connectionPool = await connectPool()
    const conn = await connectionPool.getConnection()

    try {

        await conn.execute(
            `
            SELECT id, balance, status
            FROM accounts
            WHERE id = :id
            FOR UPDATE
            `,
            { id: idReciver }
        );

        await conn.execute(
            `
            SELECT id, balance, status
            FROM accounts
            WHERE id = :id
            FOR UPDATE
            `,
            { id: idSender }
        );


        const dataStatus = await conn.execute("SELECT * FROM accounts where id = :id", {
            id: idReciver
        })

        const tampStatus = dataStatus.rows[0][3]
        

        if (!dataStatus) {
            throw new Error("Data Not Found")
        }
        
        if(tampStatus !== "ACTIVE") {
            throw new Error("Status is INACTIVE")
        }

        const dataReciver = await conn.execute(`SELECT * FROM accounts WHERE id = :id`, {
            id: idReciver
        })

        const finalData = dataReciver.rows[0][2] + nominal

        const dataSender = await conn.execute(`SELECT * FROM accounts WHERE id = :id`, {
            id: idSender
        })

        console.log(dataSender, "===> DATA SENDER")

        const dataFinalSender = dataSender.rows[0][2] - nominal

        await conn.execute(`
            UPDATE accounts
            SET balance = :amount
            WHERE id = :id
        `, {
            amount: finalData,
            id: idReciver
        })

        await conn.execute(`
            UPDATE accounts
            SET balance = :amount
            WHERE id = :id
        `, {
            amount: dataFinalSender,
            id: idSender
        })

        await conn.commit()

        const responseResult = {
            status: 201,
            data: "Successed Transfer"
        }

        return responseResult
        
    } catch (error) {
        await conn.rollback()
        console.log(error)
    }finally {
        await conn.close()
    }
}


const objectParams = {
    idReciver: 1,
    idSender: 2,
    nominal: 16000
}

transferTransaction(objectParams)

module.exports = {
    transferTransaction
}