const User = require("../models/user.model");

exports.create = async (req, res) => {
    try {
        const {name, surname, age} = req.body;
        const user = await User.create({name, surname, age});

        res.status(201).json({message: "user yaratildi", user})
    } catch (error) {
        res.status(500).json({message: "user yaratilmadi", error: error.message})        
    }
}

exports.getuser = async (req, res) => {
    try {
        const user = await User.find();
        res.status(200).json({message: "userlar olindi", user})
    } catch (error) {
        res.status(500).json({message: "userlar olindi emas", error: error.message})
    }
}