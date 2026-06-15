document.addEventListener('DOMContentLoaded', () => {
   
  const artistsData = [
    { name: 'Henrique & Juliano', image: './img/henrique-juliano.jpg'},
    { name: 'Jorge & Mateus', image: './img/jorge-mateus.jpg'},
    { name: 'Zé Neto & Cristiano', image: './img/ze-neto.jpg'},
    { name: 'Gustamo Lima', image: './img/gustavo-limma.jpg'},
    { name: 'Matheus & Kauan', image: './img/mateus-kauan.jpg'},
    { name: 'Luan Santana', image: './img/luan-santana.jpg'},
  ];

  const albumsData = [
    { name: 'White Noise', artist:'Sleepy John', image: './img/white-noise.jpg'},
    { name: 'O Céu Explica Tudo', artist:'Henrique & Juliano', image: './img/album-ceu-explica.jpg'},
    { name: 'Nada como um dia após o outro', artist:'Racionais', image: './img/vida-loka.jpg'},
    { name: 'HIT ME HAD AND SOFT', artist:'Billie Eilish', image: './img/hit-me.jpg'},
    { name: 'CAJU', artist:'Liniker', image: './img/album-caju.jpg'},
    { name: 'Escândalo Íntimo', artist:'Luiza Sonsa', image: './img/album-escandalo.jpg'},
  ];

  const artistGrid = document.querySelector('.artists-grid')
  const albumsGrid = document.querySelector('.albums-grid')

  artistsData.forEach( artist => {
    const artistCard = document.createElement('div')
    artistCard.classList.add('artist-card')
    
    artistCard.innerHTML = `
        <img src="${artist.image}" alt="imagem do ${artist.name}">
        </div>
          <h3>${artist.name}</h3>
          <p>artista</p>
        </div>
    
    `

    artistGrid.appendChild(artistCard)

  })

  albumsData.forEach( album => {
    const albumCard = document.createElement('div')
    albumCard.classList.add('album-card')
    
    albumCard.innerHTML = `
        <img src="${album.image}" alt="imagem do ${album.name}">
        <div>
          <h3>${album.name}</h3>
          <p>${album.artist}</p>
        </div>
    
    `

    albumsGrid.appendChild(albumCard)

  })

})