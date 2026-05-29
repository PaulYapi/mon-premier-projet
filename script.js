// Mon premier JavaScript

// 1. Changer le titre quand on clique dessus
document.querySelector('h1').addEventListener('click', function() {
    alert('Bonjour ! ACCES INTERDIT 👋');
});

// 2. Changer la couleur du fond aléatoirement
document.querySelector('h1').addEventListener('dblclick', function() {
    const couleurs = ['#1a1a2e', '#0f3460', '#16213e', '#1b262c'];
    const aleatoire = couleurs[Math.floor(Math.random() * couleurs.length)];
    document.body.style.backgroundColor = aleatoire;
});
document.querySelector('#monBouton').addEventListener('click', function() {
    document.querySelector('h1').style.color = '#ff6b6b';
});