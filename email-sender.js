// Tâche 5: Envoyeur d'email
// Avant d'exécuter ce fichier, installez le package:
// npm install nodemailer

const nodemailer = require('nodemailer');

// ATTENTION: Remplacez ces valeurs par vos propres informations
// N'OUBLIEZ PAS de supprimer vos vraies informations avant de pousser sur GitHub!
const EMAIL_CONFIG = {
    service: 'gmail', // ou 'yahoo', 'outlook', etc.
    user: 'oussemabaklouti@gmail.com',     // Remplacez par votre email
    pass: 'O1ssema+ameniazerty1234'     // Remplacez par votre mot de passe d'application
};

// Créer un transporteur
const transporter = nodemailer.createTransport({
    service: EMAIL_CONFIG.service,
    auth: {
        user: EMAIL_CONFIG.user,
        pass: EMAIL_CONFIG.pass
    }
});

// Fonction pour envoyer un email
async function sendEmail(to, subject, text, html = null) {
    try {
        // Options de l'email
        const mailOptions = {
            from: EMAIL_CONFIG.user,
            to: to,
            subject: subject,
            text: text,
            html: html || `<p>${text}</p>`
        };

        // Envoyer l'email
        console.log('Envoi de l\'email en cours...');
        const info = await transporter.sendMail(mailOptions);
        
        console.log('Email envoyé avec succès!');
        console.log('ID du message:', info.messageId);
        console.log('Réponse:', info.response);
        
        return info;
    } catch (error) {
        console.error('Erreur lors de l\'envoi de l\'email:', error.message);
        throw error;
    }
}

// Fonction pour vérifier la configuration
async function verifyEmailConfig() {
    try {
        console.log('Vérification de la configuration email...');
        await transporter.verify();
        console.log('Configuration email valide!');
        return true;
    } catch (error) {
        console.error('Configuration email invalide:', error.message);
        return false;
    }
}

// Exemple d'utilisation
async function main() {
    // Vérifier la configuration d'abord
    const isConfigValid = await verifyEmailConfig();
    
    if (!isConfigValid) {
        console.log('Veuillez configurer vos informations email dans le fichier.');
        return;
    }

    // Envoyer un email de test
    try {
        await sendEmail(
            'oussema.baklouti@outlook.com',  // Remplacez par l'email du destinataire
            'Test depuis Node.js',
            'Ceci est un email de test envoyé depuis Node.js avec Nodemailer!',
            '<h2>Test depuis Node.js</h2><p>Ceci est un email de test envoyé depuis <strong>Node.js</strong> avec Nodemailer!</p>'
        );
    } catch (error) {
        console.error('Échec de l\'envoi:', error.message);
    }
}

// Exporter les fonctions pour réutilisation
module.exports = {
    sendEmail,
    verifyEmailConfig,
    transporter
};

// Exécuter si le fichier est appelé directement
if (require.main === module) {
    main();
}

// NOTES IMPORTANTES:
// 1. Pour Gmail, vous devez activer l'authentification à 2 facteurs
//    et créer un "mot de passe d'application"
// 2. Remplacez VOTRE_EMAIL@gmail.com par votre vrai email
// 3. Remplacez VOTRE_MOT_DE_PASSE_APP par votre mot de passe d'application
// 4. Remplacez destinataire@example.com par l'email du destinataire
// 5. SUPPRIMEZ VOS VRAIES INFORMATIONS avant de pousser sur GitHub!