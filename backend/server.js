import app from './src/app.js'
import connectDB from './src/db/db.js'
import dotenv from "dotenv"
dotenv.config()

connectDB()

app.listen(process.env.PORT, () => console.log(`The server is running at http://localhost:${process.env.PORT}`))