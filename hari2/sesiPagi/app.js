const express = require("express")
const app = express()
const PORT = process.env.PORT || 3000
// const { expressMiddleware } = require("@as-integrations/express5")
const { expressMiddleware} = require("@as-integrations/express5")
const { ApolloServer } = require("@apollo/server")

app.use(express.json()); 

const products = [
    {
        id: 1,
        nama: "Batok mio",
        price: 50000,
        qty: 50
    },
    {
        id: 2,
        nama: "kursi lipat",
        price: 50000,
        qty: 50
    },
    {
        id: 3,
        nama: "kampas mio",
        price: 50000,
        qty: 50
    },
    {
        id: 4,
        nama: "ban mio",
        price: 50000,
        qty: 50
    },
    {
        id: 5,
        nama: "stang mio",
        price: 50000,
        qty: 50
    },
    {
        id: 6,
        nama: "macbook neo",
        price: 50000,
        qty: 50
    },
]

const users = [
    {
        id: 1,
        name: "latif"
    },
    {
        id: 2,
        name: "hosea"
    },
    {
        id: 3,
        name: "charile"
    },
]

const schemaGraph = `
    type Product {
        id: ID
        nama: String
        price: Int
        qty: Int
    }

    type User {
        id: ID
        name: String
    }

    type Query {
        products: [Product]
        users: [User]
    }
`;

const resolvers = {
    Query: {
        products: () => products,
        users: () => users
    }
}


async function startServer() {
    const server = new ApolloServer({
        typeDefs: schemaGraph,
        resolvers
    })

    await server.start()

    app.get("/products", (req, res) => {
        res.send("aku terpanggil di port 3000")
    })

   app.use("/graphql", expressMiddleware(server, {}))

    app.listen(PORT, () => {
        console.log(`I LOVE YOU ${PORT}` )
    })
}

startServer().catch((error) => {
    console.error("Failed to start Express and Apollo GraphQL:", error)
})


