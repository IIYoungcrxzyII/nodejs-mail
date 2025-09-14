// Tâche 4: Générateur de mots de passe
// Avant d'exécuter ce fichier, installez le package:
// npm install generate-password

const generator = require('generate-password');

function generateRandomPassword() {
    // Générer un mot de passe avec des options personnalisées
    const password = generator.generate({
        length: 12,           // Longueur du mot de passe
        numbers: true,        // Inclure des chiffres
        symbols: true,        // Inclure des symboles
        lowercase: true,      // Inclure des lettres minuscules
        uppercase: true,      // Inclure des lettres majuscules
        excludeSimilarCharacters: true,  // Exclure les caractères similaires
        exclude: '"\'`',      // Exclure certains caractères spécifiques
        strict: true          // S'assurer qu'au moins un caractère de chaque type est inclus
    });
    
    console.log('Mot de passe généré:', password);
    return password;
}

// Générer et afficher un mot de passe
generateRandomPassword();

// Générer plusieurs mots de passe
console.log('\n--- Génération de 5 mots de passe ---');
for (let i = 1; i <= 5; i++) {
    console.log(`Mot de passe ${i}:`, generateRandomPassword());
}

// Fonction pour générer un mot de passe avec des paramètres personnalisés
function generateCustomPassword(options = {}) {
    const defaultOptions = {
        length: 8,
        numbers: true,
        symbols: false,
        lowercase: true,
        uppercase: true
    };
    
    const finalOptions = { ...defaultOptions, ...options };
    const password = generator.generate(finalOptions);
    
    console.log(`Mot de passe personnalisé (${JSON.stringify(finalOptions)}):`, password);
    return password;
}

// Exemples d'utilisation avec des options personnalisées
console.log('\n--- Mots de passe personnalisés ---');
generateCustomPassword({ length: 16, symbols: true });
generateCustomPassword({ length: 6, symbols: false, numbers: false });