import express from "express"
import User from "../models/User.js"

export const createUser = async function (req, res) {
    const newUser = new User(req.body)
    const savedUser = await newUser.save()
    res.status(200).json(savedUser)
}