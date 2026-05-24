import Comment from "../models/Comment.js"
import Post from "../models/Post.js"
import User from "../models/User.js"


// On recupère tous les commentaires d'un article
export const getPostComments = async function (req,res) {
    const comments = await Comment.find({post: req.params.postId})
        .populate("user", "username img")
        .sort({createdAt: -1})
    res.status(200).json({message: "Tous les commentaires", data: comments})

}

export const addComment = async function (req, res) {
    
    const {userId} = req.auth()

    if (!userId) {
        return res.status(404).json({message: "Vous n'etes pas authentifié !"})
    }

    const user = await User.findOne({clerkId: userId})
     
    if (!user) {
        return res.status(404).json({message: "Cet utilisateur n'existe pas !"})
    }
    
    const postId = req.params.postId;

    const {desc} = req.body

    const newComment = new Comment({
        desc,
        user: user?._id,
        post: postId
    })

    const savedComment = await newComment.save()

    res.status(200).json({message: "Commentaire ajouté avec succès", data: savedComment})

}

export const deleteComment = async function (req, res) {

    const {userId} = req.auth()

    if (!userId) {
        return res.status(404).json({message: "Vous n'etes pas authentifié"})
    }

    const user = await User.findOne({clerkId: userId})

    if (!user) {
        return res.status(404).json({message: "Cet utilisateur n'existe pas !"})
    }

    const id = req.params.id

    const deletedComment = await Comment.findOneAndDelete({
        _id:  id,
        user: user?._id
    })

    if (!deleteComment) {
        return res.status(404).json({message: "Vous ne pouvez supprimez que vos articles !"})
    }

    res.status(200).json({message: "Commentaire  suprimé avec succès !"})

}


