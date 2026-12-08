const { Sequelize, DataTypes, Model } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "oracle",
  username: process.env.DB_USER || "system",
  password: process.env.DB_PASSWORD || "localhost",
  dialectOptions: {
    connectString:
      process.env.DB_CONNECT_STRING || "localhost:1521/FREEPDB1",
  },
  pool: {
    max: 10,
    min: 1,
    acquire: 30000,
  },
  logging: false,
});


// =================================
const Book = sequelize.define(
  "Book",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    author: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
  },
  {
    tableName: "BOOKS",
    timestamps: false,
  }
);


// ==================================
class Category extends Model {}

Category.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Category",
    tableName: "CATEGORIES",
    timestamps: false,
  }
);





// =========================================== RUNING
async function connectDB() {
  try {
    await sequelize.authenticate();

    console.log("Database connected");
    console.log("Define Model :", Book.name);
    console.log("Class Model  :", Category.name);
  } catch (err) {
    console.error(err);
  }
}

connectDB();




module.exports = {
    sequelize,
    Book,
    Category,
};