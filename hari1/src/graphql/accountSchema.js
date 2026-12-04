const accountServices = require("../services/accountSrvices");

const typeDefs = `#graphql
  type Account {
    id: ID!
    accountNumber: String!
    name: String!
    balance: Int!
    status: String!
  }

  type Query {
    accounts: [Account!]!
    account(id: ID!): Account
  }

  type Mutation {
    createAccount(name: String!, status: String!, balance: Int!): Account!
  }
`;

const resolvers = {
	Query: {
		accounts: () => {
			const data = accountServices.getDataAccounts();
			// Di REST, kalau kosong service mengembalikan string "Data Masih Kosong".
			// Untuk GraphQL bertipe [Account!]!, kembalikan array kosong [] jika bukan array.
			return Array.isArray(data) ? data : [];
		},
		account: (_, { id }) => {
			return accountServices.dataAccountById(Number(id));
		},
	},
	Mutation: {
		createAccount: (_, { name, status, balance }) => {
			return accountServices.handlePostDataAccount({ name, status, balance });
		},
	},
};

module.exports = {
	typeDefs,
	resolvers,
};
