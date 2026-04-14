// Максимально простой курсор (js/cursor.js)
(function() {
    if (window.innerWidth <= 768) return;

    // Создаем простой круг
    const cursor = document.createElement('div');
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: rgba(108, 99, 255, 0.5);
        border: 2px solid white;
        border-radius: 50%;
        pointer-events: none;
        z-index: 99999;
        transform: translate(-50%, -50%);
        transition: transform 0.1s ease;
    `;
    document.body.appendChild(cursor);

    // Просто следуем за мышью
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Эффект при наведении
    const buttons = document.querySelectorAll('a, button, .clickable');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursor.style.background = 'rgba(108, 99, 255, 0.8)';
        });
        btn.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.background = 'rgba(108, 99, 255, 0.5)';
        });
    });

    // Прячем стандартный курсор
    document.body.style.cursor = 'none';
})();