const { getAllData } = require("../services/customersServices")


async function getAllDataCustomers(req, res) {
    

    try {
        const dataResult = await getAllData()
        // console.log(dataResult,"===> INI APA")

        res.status(200).json(dataResult)

    } catch (error) {
        console.log(error)
    }
}


module.exports = {
    getAllDataCustomers
}