const { app, ready } = require("./app")
const PORT = process.env.PORT || 3000

ready.then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
    console.log(`GraphQL endpoint: http://localhost:${PORT}/graphql`)
  })
})