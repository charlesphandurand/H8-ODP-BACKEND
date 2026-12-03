const dataBasAccounts = require("../../dataDummy")



const getDataAccounts = () => {
    // console.log(dataBasAccounts);
    return dataBasAccounts
    
}


const dataById = (id) => {
    // console.log(id, "ini dari repo");

    const dataByIdAccount = dataBasAccounts.find(account => account.id === id)
    // console.log(dataByIdAccount);
    return dataByIdAccount
    
}


module.exports = {
    getDataAccounts,
    dataById
}