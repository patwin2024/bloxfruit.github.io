const container = document.querySelector('.dot-container');

for (let i = 0; i < 300; i++) {  // Number of dots
  const dot = document.createElement('div');
  dot.className = 'dot';
  dot.style.left = `${Math.random() * 100}vw`;
  dot.style.top = `${Math.random() * 100}vh`;
  container.appendChild(dot);
}