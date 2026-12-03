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



const handlePostDataAccount = (data) => {

    const dataAccount = accountRepositories.getDataAccounts()
    const idNew = dataAccount[dataAccount.length -1].id + 1


    let tampAccountNumber = ""
    
    for (let index = 0; index < 6; index++) {
        const digitRandom = Math.floor( Math.random() * 9);

        tampAccountNumber = tampAccountNumber + digitRandom
    }

    data.id = idNew
    data.accountNumber = tampAccountNumber

    return accountRepositories.createDataAccount(data)
}

module.exports = {
    getDataAccounts,
    dataAccountById,
    handlePostDataAccount
}