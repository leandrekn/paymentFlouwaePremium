import express from 'express';
import cors from 'cors';
import firebase from './firebase.js';
import config from './config.js';
import bodyParser from 'body-parser';

import {
    getFirestore,
    doc,
    updateDoc,
    Timestamp
} from 'firebase/firestore';

const app = express();
const db = getFirestore(firebase);

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

app.get('/create', async (req, res) => {
    const data = req.query;
    const uId = data.returnContext;
    const responsecode = parseInt(data.responsecode, 10);

    const tab = uId.split(",");
    const clientId = tab[0];
    const abondateString = tab[1];
    const prix = parseInt(tab[2], 10);

    // Convertir la chaîne de date en Timestamp Firestore
    const abondate = Timestamp.fromDate(new Date(abondateString));

    // Si le paiement a échoué
    if (responsecode !== 0) {
        return res.status(400).send(`
            <!DOCTYPE html>
            <html>
                <head>
                    <title>Paiement échoué</title>
                    <style>
                        body {
                            margin: 0;
                            padding: 0;
                            font-family: Arial, sans-serif;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            height: 100vh;
                            background-color: #f8d7da;
                            color: #721c24;
                        }
                        .content {
                            text-align: center;
                        }
                    </style>
                </head>
                <body>
                    <div class="content">
                        <h1>Paiement échoué</h1>
                        <p>Le paiement n'a pas pu être effectué. Veuillez réessayer.</p>
                    </div>
                </body>
            </html>
        `);
    }

    try {
        // Déduire la durée de l'abonnement à partir du prix
        let abonnementDuree = null;
        if (prix === 100) {
            abonnementDuree = '1mois';
        } else if (prix === 3700) {
            abonnementDuree = '6mois';
        } else if (prix === 7200) {
            abonnementDuree = '1an';
        }

        // Référence au document utilisateur
        const userDocRef = doc(db, "Users", clientId);

        // Mise à jour des données abonnement
        await updateDoc(userDocRef, {
            abonnementDate: abondate,
            abonnementDuree: abonnementDuree,
            certifie: true
        });

        // Réponse HTML de succès
        res.status(200).send(`
            <!DOCTYPE html>
            <html>
                <head>
                    <title>Paiement effectué avec succès</title>
                    <style>
                        body {
                            margin: 0;
                            padding: 0;
                            font-family: Arial, sans-serif;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            height: 100vh;
                            background-color: #f4f4f4;
                        }
                        header {
                            background: linear-gradient(to right, #015362, #83f0fa);
                            padding: 20px;
                            color: white;
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            width: 100%;
                            position: fixed;
                            top: 0;
                        }
                        header h1 {
                            margin: 0;
                            font-size: 24px;
                        }
                        .content {
                            text-align: center;
                            margin-top: 100px;
                        }
                    </style>
                </head>
                <body>
                    <header>
                        <h1>Flouwae</h1>
                    </header>
                    <div class="content">
                        <h1>Paiement effectué avec succès !</h1>
                        <p>Vous devez relancer l'application pour accéder à votre abonnement.</p>
                    </div>
                </body>
            </html>
        `);
    } catch (error) {
        console.error("Erreur lors de la mise à jour du document: ", error);
        return res.status(500).json({
            error: `Impossible de mettre à jour le paiement: ${error.message}`,
        });
    }
});

app.listen(config.port, () =>
    console.log(`🚀 Serveur lancé sur ${config.hostUrl}`)
);