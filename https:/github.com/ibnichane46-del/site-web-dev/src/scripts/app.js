// filepath: /site-web-dev/site-web-dev/src/scripts/app.js

document.addEventListener('DOMContentLoaded', () => {
    const greetingElement = document.createElement('h1');
    greetingElement.textContent = 'Bienvenue sur notre site de développement web!';
    document.body.appendChild(greetingElement);

    const button = document.createElement('button');
    button.textContent = 'Cliquez ici';
    document.body.appendChild(button);

    button.addEventListener('click', () => {
        alert('Merci d\'avoir cliqué sur le bouton!');
    });
});