const btn = document.getElementById('colorBtn');

btn.addEventListener('click', () => {
    const colors = ['#fde68a', '#f87171', '#34d399', '#60a5fa', '#fbbf24', '#a78bfa'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
});
