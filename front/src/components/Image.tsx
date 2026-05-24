import React from "react";
import {IKImage} from "imagekitio-react"


const Image = function ({className, w, h, alt, src }) {
    return (
        <IKImage
            urlEndpoint={import.meta.env.VITE_IK_URL_ENDPOINT}
            loading="lazy"
            className={className}
            path={src}
            lqip={{active: true, quality: 20}}
            width={w}
            height={h}
            alt={alt}
            transformation={[
               {
                height: h,
                width: w
               }
            ]}
        />
    )
}

export default Image