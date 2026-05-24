import { useAuth, useUser } from "@clerk/clerk-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import React, { useEffect, useRef, useState } from "react"
import ReactQuill from "react-quill-new"
import "react-quill-new/dist/quill.snow.css"
import apiRequest from "../utils/apiRequest"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"
import { IKContext, IKUpload } from "imagekitio-react"
import Upload from "../components/Upload"

export interface ImageKitResponseImage {
    description?: string,
    fileId: string,
    fileType: "image",
    filePath: string,
    height?: number,
    size?: number,
    width?: number,
    name: string,
    url: string,
    thumbnailUrl: string
}

export interface ImageKitResponseVideo {
    description?: string,
    fileId: string,
    fileType: "non-image",
    filePath: string,
    height?: number,
    size?: number,
    width?: number,
    bitRate?: number,
    duration?: number,
    name: string,
    url: string,
}

const Write = function () {

    const [value, setValue] = useState("")

    const {getToken} = useAuth()

    const queryClient = useQueryClient()

    const formRef = useRef<HTMLFormElement | null>(null)

    const [cover, setCover] = useState<ImageKitResponseImage | null>(null)

    const [progress, setProgress] = useState(0)

    const [img, setImg] = useState<ImageKitResponseImage | null>(null)

    const [video, setVideo] = useState<ImageKitResponseVideo | null>(null)

    const createPost = async function (data: {title: string, category: string, desc:string, content:string}) {
        const token = await getToken()
        const res = await apiRequest.post("/api/posts", data, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }) ;
        return res.data;
    } 

    const mutation = useMutation({

        mutationFn: createPost,

        onSuccess: (result)=> {
            const {post} = result
            toast.success("le post a été crée avec succès")

            queryClient.invalidateQueries({queryKey: ["posts"]})

            formRef.current?.reset();

            setValue("");

            console.log(post)
        },
        onError: () => {
            toast.error("Une érreur s'est produite !")
        }
    })

    const handleSubmit = function (e: React.FormEvent<HTMLFormElement>) {

        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        const data = {
            img: cover?.filePath || "",
            title: (formData.get("title") as string) || "",
            desc: (formData.get("desc") as string) || "",
            category: (formData.get("category") as string) || "general",
            content: value
        }

        if (!data.content || !data.title || !data.desc || !data.category) {
            toast.error("Tous les champs sont obligatoires !");
            return;
        }

        mutation.mutate(data)
    }


    useEffect(function() {
       if (img) {
        setValue((prev) =>  prev + ` <p><img src="${img?.url}" alt="image"/></p>`)
       }
    }, [img])


    useEffect(function(){
        if (video) {
            setValue((prev) => prev + ` <iframe class="ql-video" src="${video.url}"/></p>`)
        }
    }, [video])




    // initialement
    const {isLoaded, isSignedIn} = useUser()

    // if (!isLoaded) {
    //     return <div>Chargement en cours..</div>
    // }

    // if (isLoaded && !isSignedIn) {
    //     return <div>Vous devez vous connecter!</div>
    // }

    return (
        <div className="h-[calc(100vh-64px)] flex flex-col gap-6 md:h-[calc(100vh-80px)]">

            <h1>Créer un nouveau poste</h1>

            <form ref={formRef} onSubmit={handleSubmit}  className="flex flex-col gap-6 mb-6 flex-1">

                <Upload type="image" setProgress={setProgress} setData={setCover}>
                    <button className="p-2 w-max bg-white text-sm rounded-xl shadow-md text-gray-500">Ajouter une image</button>
                </Upload>

                <input required type="text" name="title" className="text-3xl  text-gray-600 bg-transparent font-semibold outline-none" placeholder="Saisissez le titre" />

                <div className="gap-4 flex items-center">
                    <label className="text-sm"  htmlFor="category">Choisissez une catégorie</label>

                    <select required name="category" className="rounded-xl bg-white shadow-md p-2 " id="category">
                        <option value="general">Général</option>
                        <option value="btp">BTP</option>
                        <option value="gc">Génie civil</option>
                        <option value="economics">Economie</option>
                        <option value="education">Education</option>
                        <option value="sciences">Sciences</option>
                        <option value="technologies">Technologies</option>
                        <option value="art">Art et Culture</option>
                    </select>

                </div>
                {"Progress: " + progress}
                <textarea required name="desc"  className="p-4 bg-white shadow-md rounded-xl border border-gray-200 outline-none focus:border-lime-500 focus:outline-lime-500 transition-all duration-200"  placeholder="Ecrivez une description de votre article" id=""></textarea>

                <div className="flex flex-col flex-1 space-y-1">
                    
                    <div className="flex flex-row items-center space-x-1">

                        <div className="cursor-pointer">
                            <Upload type="image" setProgress={setProgress} setData={setImg}>
                                <button className="p-2 w-max bg-white text-sm rounded-xl shadow-md text-gray-500">🎴</button>
                            </Upload>
                        </div>

                        <div className="cursor-pointer">
                            <Upload type="video" setProgress={setProgress} setData={setVideo}>
                                <button className="p-2 w-max bg-white text-sm rounded-xl shadow-md text-gray-500">▶</button>
                            </Upload>
                        </div>

                    </div>

                    <ReactQuill value={value} onChange={setValue}  className="flex-1 rounded-xl bg-white shadow-md" theme="snow"/>

                </div>

                <button disabled={mutation.isPending || 0 > progress &&  progress < 100} className="text-white w-fit bg-blue-800 rounded-xl font-medium disabled:cursor-not-allowed cursor-pointer disabled:opacity-70 px-4 py-2">{mutation.isPending ? <Loader2 className="w-5 h-5 animate-spin text-white"/> :"Créer l'article"}</button>

            </form>
        </div>
    )
}


export default Write