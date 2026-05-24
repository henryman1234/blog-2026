import React, { useRef } from "react"
import CommentItem, { type CommentData } from "./CommentItem"
import apiRequest from "../utils/apiRequest"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useAuth } from "@clerk/clerk-react"
import { toast } from "sonner"

const Comments = function ({postId} : {postId: string}) {

    const queryClient = useQueryClient()

    const {getToken} = useAuth()

    const formRef = useRef<HTMLFormElement | null>(null)

    //******FETCH ALL COMMENTS*********** */
    const fetchComments = async function (postId: string) {
        const res = await apiRequest.get(`/api/comments/${postId}`)
        return res.data
    }

    const {error, isPending, data:comments} = useQuery({
        queryKey: ["Comments", postId],
        queryFn: () => fetchComments(postId)
    })

    // *******CREATE A COMMENT*********
    const createComment = async function (data: { desc: string }) {
        const token = await getToken();
        const res = await apiRequest.post(`/api/comments/${postId}`, data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return res.data
    }

    const mutation = useMutation({
        mutationFn: createComment,

        onSuccess: (data) => {
            const {message} = data
            toast.success(message)
            formRef.current?.reset()
            queryClient.invalidateQueries({queryKey: ["Comments", postId]})
        },
        onError: () => {
            toast.error("Une érreur est survenue !")
        }

    })

    const handleSubmit = async function (e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget)

        const data = {
            desc: (formData?.get("desc") as string) || "",
        }

        mutation.mutate(data)

    }
    



    if (isPending) {
        return "Chargement des commentaires en cours"
    }

    if (error) {
        return "Une érreur s'est produite " + error?.message
    }


    return (
        <div className="flex flex-col gap-6 lg:w-3/5">
            <h1 className="underline text-gray-500 text-xl">Les commentaires</h1>
            <form ref={formRef} onSubmit={handleSubmit} className="flex  flex-col gap-3  w-full">
                <textarea className="w-full p-4 outline-none text-gray-500 rounded-xl bg-white/80" name="desc" id="" placeholder="Ecrivez un commentaire"></textarea>
                <button className="px-4 py-3 bg-blue-800 w-fit text-white font-medium rounded-xl">Envoyer</button>
            </form>

            {comments.data.map(function(comment: CommentData) {
                return (
                    <CommentItem key={comment?._id} comment={comment}/>
                )
            })}
        </div>
    )
}

export default Comments