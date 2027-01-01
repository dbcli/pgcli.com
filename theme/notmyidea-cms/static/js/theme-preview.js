document.querySelectorAll('figure img[data-alt]').forEach((image) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-preview';
    button.setAttribute('aria-label', image.alt + ' with a light background');
    button.setAttribute('aria-pressed', 'false');

    const dark = image.getAttribute('src');
    const light = image.dataset.alt;
    button.addEventListener('click', () => {
        const showLight = button.getAttribute('aria-pressed') === 'false';
        image.src = showLight ? light : dark;
        button.setAttribute('aria-pressed', String(showLight));
    });

    image.replaceWith(button);
    button.appendChild(image);
});
document.getElementById('preview-help').hidden = false;
