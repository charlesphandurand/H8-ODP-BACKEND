const accountServices = require("../services/accountSrvices")

const getAllDataAccounts = (req, res) => {
    const dataFromServices = accountServices.getDataAccounts()

    console.log(dataFromServices)

    // res.status(200).json(dataFromServices)
    res.render("accountPage", { dataAccount: dataFromServices })
}


const getDataById = (req, res) => {
    const paramsId = Number(req.params.id)

    const dataById = accountServices.dataAccountById(paramsId)

    res.status(200).json(dataById)
}

const handlePostDataAccount = (req, res) => {
    const inputData = req.body

    const maniupulateData = {
        name: inputData.name,
        status: inputData.status,
        balance: inputData.balance
    }

    const resultData = accountServices.handlePostDataAccount(maniupulateData)

    if (!resultData) {
        const error = new Error("Something Wrong")
        error.statusCode = 500
        throw error
    }

    res.status(201).json(resultData)
}


module.exports = {
    getAllDataAccounts,
    getDataById,
    handlePostDataAccount
}