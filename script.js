const container = document.querySelector('.container');
const rows = 10;

for (let i = 0; i < rows * 3; i++) {
  const img = document.createElement('img');
  img.src = `https://picsum.photos/300?random=${i}`;
  container.appendChild(img);
}


function getRandomSize() {
  return `${getRandomNr()}x${getRandomNr()}`;
}

function getRandomNr() {
  return Math.floor(Math.random() * 10) + 300; 
}
