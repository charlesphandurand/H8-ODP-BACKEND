const accountRepositories = require("../repositories/accountRepositories")




const getDataAccounts = () => {
    // accountRepositories.getDataAccounts()
    const dataAccounts = accountRepositories.getDataAccounts()
    // console.log(dataAccounts, "==> SEKERANG KEPANGGIL DATANYA DI SERVICES")
    // console.log(typeof dataAccounts)


    if(!dataAccounts.length) {
        return "Data Masih Kosong"
    }


    return dataAccounts
}



const dataAccountById = (id) => {
    const dataById = accountRepositories.dataById(id)
    // console.log(id, "=> INI ID DARI SERVICES")

    if (!dataById) {
        throw new Error("Data is not defined")
    }


    return dataById
}


module.exports = {
    getDataAccounts,
    dataAccountById
}