// Tâche 3: Opérations sur les fichiers
const fs = require('fs');

// Première partie: Créer le fichier welcome.txt
console.log("Création du fichier welcome.txt...");

fs.writeFile('welcome.txt', 'Hello Node', (err) => {
    if (err) {
        console.error('Erreur lors de la création du fichier:', err);
        return;
    }
    console.log('Fichier welcome.txt créé avec succès!');
    
    // Deuxième partie: Lire le fichier welcome.txt
    console.log("Lecture du fichier welcome.txt...");
    
    fs.readFile('welcome.txt', 'utf8', (err, data) => {
        if (err) {
            console.error('Erreur lors de la lecture du fichier:', err);
            return;
        }
        console.log('Contenu du fichier:');
        console.log(data);
    });
});

// Alternative avec les promesses pour un code plus moderne
// const fsPromises = require('fs').promises;

// async function fileOperations() {
//     try {
//         // Créer le fichier
//         await fsPromises.writeFile('welcome.txt', 'Hello Node');
//         console.log('Fichier welcome.txt créé avec succès!');
        
//         // Lire le fichier
//         const data = await fsPromises.readFile('welcome.txt', 'utf8');
//         console.log('Contenu du fichier:');
//         console.log(data);
//     } catch (err) {
//         console.error('Erreur:', err);
//     }
// }

// fileOperations();