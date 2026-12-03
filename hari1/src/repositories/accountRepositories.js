const fs = require("node:fs")
const path = require("node:path")
const dataBasAccounts = require("../../dataDummy.json")

const dataFilePath = path.join(__dirname, "../../dataDummy.json")

const getDataAccounts = () => {
    return dataBasAccounts
}


const dataById = (id) => {
    const dataByIdAccount = dataBasAccounts.find(account => account.id === id)
    return dataByIdAccount
}


const createDataAccount = (data) => {
    fs.writeFileSync(
        dataFilePath,
        JSON.stringify([...dataBasAccounts, data], null, 2)
    )
    dataBasAccounts.push(data)
    return data
}


module.exports = {
    getDataAccounts,
    dataById,
    createDataAccount
}