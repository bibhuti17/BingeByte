import userModel from '../models/user.model.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

async function registerUser(req, res) {

    const { fullname, email, password } = req.body

    //To check if there exist the user with similar email or not
    const isUserAlreadyExists = await userModel.findOne({
        email
    })
    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "User Already Exists"
        })
    }

    //Hash Password //installed npm i bcryptjs and 
    const hashedPassword = await bcrypt.hash(password, 10)// 10 is for how many rounds you need to use the password
    const user = await userModel.create({
        fullname,
        email,
        password: hashedPassword
    })

    // we have to create token and pass secret in sign method
    const token = jwt.sign({
        id: user._id
    }, process.env.JWT)

    // send to cookie
    res.cookie("token", token)

    // send status
    res.status(201).json({
        message: "User registered successfully.",
        user: {
            _id: user_id,
            email: user.email,
            fullName: user.fullName
        }
    })
}

async function loginUser(req, res) {

}

export default {
    registerUser,
    loginUser
}
