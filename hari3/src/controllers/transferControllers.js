const { transferTransaction } = require("../services/tranactionServices")


async function handleTransfer(req, res) {
    try {
        let payload = {
            idReciver: 1,
            idSender: 2,
            nominal: 16000
        }
        
        const handleTransferTransaction = await transferTransaction(payload)

        res.status(handleTransfer.status).json(handleTransferTransaction)
    } catch (error) {
        console.log(error)
        res.status(500).json(error)
    }
}



module.exports = {
    handleTransfer
}