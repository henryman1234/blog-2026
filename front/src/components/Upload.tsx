import { IKContext, IKUpload } from "imagekitio-react";
import React, { useRef, type SetStateAction } from "react";
import { toast } from "sonner";
import type { ImageKitResponseImage, ImageKitResponseVideo } from "../pages/Write";

interface  UploadData {
    setData: (res: any) => void
    setProgress: (progress: number) => void,
    children: React.ReactNode,
    type: string
}


const Upload = function ({setData, type, setProgress, children}: UploadData) {

    const onError =  function (error: any) {
        console.log(error)
        toast.error("Le téleversement de l'image a échoué")
    }

    const onSuccess =  function (res: any) {
        toast.success("Le téleversement de l'image a reussi")
        console.log(res)
        setData(res)
    }

    const onUploadProgress = function (progress: any) {
        console.log(progress)
        setProgress(Math.round( progress.loaded / progress.total)*100)
    }

    const ref = useRef<HTMLInputElement>(null)

    // This function chceck the authentifcation's state before uploading files
    const authenticator = async function () {

        try {

            const res =  await fetch(`${import.meta.env.VITE_API_URL}/api/posts/upload-auth`, {
                method: "GET",
                cache: "no-store"
            });

            if (!res.ok) {
                const errorText = await res.text();
                throw new Error(
                    `Request failed with status ${res.status}: ${errorText}`
                )
            }

            const data = await res.json();
            const {signature, expire, token} = data
            return {signature, expire, token}
            
        } catch (error) {
            console.error("Authentication error: ", error)
            throw new Error("Authentication request failed")
        }
    }

    return (
        <IKContext
            publicKey={import.meta.env.VITE_IK_PUBLIC_KEY}
            urlEndpoint={import.meta.env.VITE_IK_URL_ENDPOINT}
            authenticator={authenticator}
        >
            <IKUpload
                onError={onError}
                onSuccess={onSuccess}
                onUploadProgress={onUploadProgress}
                useUniqueFileName
                className="hidden"
                ref={ref}
                accept={`${type}/*`}
            />

        <div className="cursor-pointer" onClick={function () {
            ref?.current?.click()
        }}>{children}</div>


    </IKContext>
    )
}

export default Upload