const productos = [
    {
    nombre: 'Bolso Loewe',
    descripcion: 'Bolso blanco.',
    precio: 2140,
    imagen: 'img/img1.jpg',
    },
    {
    nombre: 'Bolso Bauty',
    descripcion: 'Bolso pequeño. Dos colores, cafe y negro..',
    precio: 1500,
    imagen: 'img/img2.jpg'
    },
    {
    nombre: 'Bolso YSL',
    descripcion: 'Bolso rojo intenso brillante.',
    precio: 11000,
     imagen: 'img/img3.jpg'
    }, 
    {
    nombre: 'Bolso Grade',
    descripcion: 'Bolso grande y con espacio. Colores neutros.',
    precio: 1250,
    imagen: 'img/img4.jpg'
    },
    {
    nombre: 'Bolso Pequeño',
    descripcion: 'Bolso pequeño, ideal para dias casuales. Color negro',
    precio: 1000,
    imagen: 'img/img5.jpg'
    }
    ];
    const catalogo = document.getElementById('catalogo');
function crearTarjetaProducto(producto) {
const card = document.createElement('div');
card.className = 'producto-card';
const imagen = document.createElement('img');
imagen.src = producto.imagen;
imagen.alt = producto.nombre;
const titulo = document.createElement('h2');
titulo.textContent = producto.nombre;
const descripcion = document.createElement('p');
descripcion.textContent = producto.descripcion;
const precio = document.createElement('span');
precio.className = 'precio';
precio.textContent = `$${producto.precio.toFixed(2)}`;
const boton = document.createElement('button');
boton.className = 'btn-comprar';
boton.textContent = 'Comprar';
card.appendChild(imagen);
card.appendChild(titulo);
card.appendChild(descripcion);
card.appendChild(precio);
card.appendChild(boton);
return card;
}
function renderizarCatalogo() {
    productos.forEach(producto => {
    const tarjeta = crearTarjetaProducto(producto);
    catalogo.appendChild(tarjeta);
    });
    }
    window.onload = renderizarCatalogo;