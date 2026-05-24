import { Webhook } from "svix";
import User from "../models/User.js";

export const clerckWebHook = async function (req, res) {
    const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;
     
    if (!WEBHOOK_SECRET) {
        return res.status(500).json({ message: "Secret manquant" });
    }    

    // Récupération des headers Svix
    const svix_id = req.headers["svix-id"];
    const svix_timestamp = req.headers["svix-timestamp"];
    const svix_signature = req.headers["svix-signature"];

    if (!svix_id || !svix_timestamp || !svix_signature) {
        return res.status(400).json({ message: "Headers Svix manquants" });
    }

    // IMPORTANT : req.body est un Buffer grâce à bodyParser.raw
    // On le convertit en string pour Svix
    const payload = req.body.toString(); 
    const wh = new Webhook(WEBHOOK_SECRET);

    let evt;

    try {
        evt = wh.verify(payload, {
            "svix-id": svix_id,
            "svix-timestamp": svix_timestamp,
            "svix-signature": svix_signature,
        });
    } catch (err) {
        console.error("Erreur de validation :", err.message);
        return res.status(400).json({ message: "Signature invalide" });
    }

    // Une fois vérifié, on peut manipuler les données
    // evt.data contient l'objet JSON déjà parsé par Svix
    const { id, username, email_addresses, image_url } = evt.data;
    console.log(evt.data )
    const eventType = evt.type;

    if (eventType === "user.created") {
        try {
            const newUser = new User({
                clerkId: id,
                username: username || `user_${id.slice(-5)}`,
             // On sécurise l'accès aux tableaux (index 0)
                email: email_addresses?.[0]?.email_address,
                img: image_url 
            });
            await newUser.save();
            console.log("✅ Utilisateur créé avec succès");
        } catch (error) {
            console.error("❌ Erreur DB :", error);
        }
    }

    if (eventType === "user.deleted") {
        try { 
            
        } catch (err) {
            console.error("❌ The user was not deleted!", err)
        }
    }

    return res.status(200).json({ success: true });
};