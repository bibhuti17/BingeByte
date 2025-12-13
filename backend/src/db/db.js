import mongoose  from "mongoose"

function connectDB() {
    mongoose.connect()
    .then(() => {
        console.log("MongoDB connected")
    })
    .catch((err) => {
        console.log("MongoDB connection error : ", err.message())
    })
};

export default connectDB