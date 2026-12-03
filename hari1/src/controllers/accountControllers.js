



// class AccountControllers {
//     static getAllDataAccounts() {

//     }
// }

const accountServices = require("../services/accountSrvices")

const getAllDataAccounts = (req, res) => {
    // accountServices.getDataAccounts()

    const dataFromServices = accountServices.getDataAccounts()
    const queryString = req.query
    console.log(queryString)

    res.status(200).json(dataFromServices)
}


const getDataById = (req, res) => {
    const paramsId = Number(req.params.id)
    // console.log(paramsId)


    const dataById = accountServices.dataAccountById(paramsId)
    // res.send("getDataById")

    res.status(200).json(dataById)
}


module.exports = {
    getAllDataAccounts,
    getDataById
}