import express from "express"
import Post from "../models/Post.js"
import User from "../models/User.js"
import ImageKit from "imagekit"


export const getPosts = async function (req,res) {

    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 2
    const skip = (page - 1) * limit

    const [posts, totalPosts] = await Promise.all([
        Post.find()
            .populate("user", "username")
            .sort({createdAt: -1})
            .limit(limit)
            .skip(skip),
        Post.countDocuments()
    ])

    const hasMore = page < Math.ceil(totalPosts/limit)



    res.status(200).json({posts, hasMore})
}

export const getPost = async function (req, res) {
    const post= await Post.findOne({slug: req.params.slug})
        .populate("user", "username img")
    res.status(200).json(post)
}

export const createPost = async function (req, res) {

    const {userId} = req.auth()
    // console.log(req.headers)

    if (!userId) {
        return res.status(401).json({message: "Vous n'etes pas authentifié!"})
    }
    
    const user = await User.findOne({clerkId: userId})
    
    if (!user) {
        return res.status(404).json({message: "utilisateur non trouvé"})
    }

    const {content, title, desc, category, img} = req.body

    // Increment the slug number and the logic of the slug
    let slug = title.replace(/^\s+$/g, "-").toLowerCase();

    let existingPost = await Post.findOne({slug})

    let counter = 2;

    while (existingPost) {
        let temporarySlug = `${slug}-${counter}`
        existingPost = await Post.findOne({slug: temporarySlug})

        if (!existingPost) {
            slug = temporarySlug 
        }
        counter++
    }

 
    const newPost = new Post({
        user: user?._id,
        slug,
        title,
        category,
        desc,
        content,
        img
    })

    const savedPost = await newPost.save()

    res.status(200).json({message: "Le poste a éte crée", post: savedPost})
}
 

export const deletePost = async function (req, res) {

    const {userId} = req.auth();

    if (!userId) {
        return res.status(401).json({message: "Vous n'etes pas authentifié!"})
    }

    const user = await User.findOne({clerkId: userId})

    if (!user) {
        return res.status(404).json({message: "Utilisateur non trouvé !"})
    }
  
    const deletedPost = await Post.findOneAndDelete({user: user?._id, _id: req.params.id})

    if (!deletedPost) {
        return res.status(200).json({message: "Vous ne pouvez supprimer que vos posts !"})
    }

    res.status(200).json({message: "Votre a bien été supprimé"});
}

// Create an instanec of ImageKit
const imageKit = new ImageKit({
    urlEndpoint:  process.env.IK_URL_ENDPOINT,
    privateKey: process.env.IK_PRIVATE_KEY,
    publicKey: process.env.IK_PUBLIC_KEY
})

export const uploadAuth = function (req, res) {
    const result = imageKit.getAuthenticationParameters();
    res.send(result)
}