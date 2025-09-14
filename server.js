// Tâche 2: Créer un serveur web
const http = require('http');

// Créer le serveur
const server = http.createServer((req, res) => {
    // Configurer l'en-tête de réponse
    res.writeHead(200, { 'Content-Type': 'text/html' });
    
    // Envoyer la réponse HTML
    res.end('<h1>Hello Node !!!!</h1>\n');
});

// Le serveur écoute sur le port 3000
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});

// Pour arrêter le serveur, utilisez Ctrl+C dans le terminal