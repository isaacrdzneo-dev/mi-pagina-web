const productos = [
  {id:1, nombre:"AIRPODS PRO 2 (2ª GENERACIÓN)", marca:"Apple", descripcion:"Audífonos inalámbricos con Bluetooth.", precio:"S/.100.00", imagen:"images/producto1.png"},
  {id:2, nombre:"AIRPODS PRO 3", marca:"Apple", descripcion:"Audífonos inalámbricos con Bluetooth.", precio:"S/.140.00", imagen:"images/producto2.png"},
  {id:3, nombre:"CARGADOR PORTÁTIL MAGSAFE 20,000 mAh PARA IPHONE", marca:"Apple", descripcion:"Cargador Portátil Magsafe.", precio:"S/.100.00", imagen:"images/producto3.png"},
  {id:4, nombre:"AIRPODS MAX PLATEADO", marca:"Apple", descripcion:"Audífonos inalámbricos con Bluetooth.", precio:"S/.200.00", imagen:"images/producto4.png"},
  {id:5, nombre:"AURICULARES INALÁMBRICOS HP H23A COLOR CREMA", marca:"HP", descripcion:"Audífonos inalámbricos con Bluetooth.", precio:"S/.75.00", imagen:"images/producto5.png"},
  {id:6, nombre:"CABLE “USB-C” A “LIGHTNING” PARA IPHONE", marca:"Apple", descripcion:"Cable para Iphone.", precio:"S/.30.00", imagen:"images/producto6.png"},
  {id:7, nombre:"CABLE “USB-C” A “USB-C” PARA IPHONE", marca:"Apple", descripcion:"Cable para Iphone.", precio:"S/.35.00", imagen:"images/producto7.png"},
  {id:8, nombre:"CABLE “USB” A “LIGHTNING” PARA IPHONE", marca:"Apple", descripcion:"Cable para Iphone.", precio:"S/.20.00", imagen:"images/producto8.png"},
  {id:9, nombre:"BASE DE CARGA INALÁMBRICA 3 EN 1 PLEGABLE", marca:"MINGMAI", descripcion:"Base de carga inalámbrica.", precio:"S/.30.00", imagen:"images/producto9.png"},
  {id:10, nombre:"AUDÍFONOS INALÁMBRICOS PRO 6 BLUETOOTH COLOR BLANCO", marca:"PRO 6", descripcion:"Audífonos inalámbricos con Bluetooth.", precio:"S/.20.00", imagen:"images/producto10.png"},
  {id:11, nombre:"AUDÍFONOS INALÁMBRICOS PRO 6S BLUETOOTH CON CANCELACIÓN DE RUIDO", marca:"PRO 6S", descripcion:"Audífonos inalámbricos con Bluetooth.", precio:"S/.30.00", imagen:"images/producto11.png"}
];

const container = document.getElementById('productos-container');

productos.forEach(producto => {
  const card = document.createElement('div');
  card.className = 'producto-card';

  card.innerHTML = `
    <img src="${producto.imagen}" alt="${producto.nombre}" draggable="false" oncontextmenu="return false;">
    <h2>${producto.nombre}</h2>
    <p class="precio">${producto.precio}</p>
    <p><strong>Marca:</strong> ${producto.marca}</p>
    <p>${producto.descripcion}</p>
  `;
  
  card.addEventListener('click', () => {
    window.location.href = `producto_detalle.html?id=${producto.id}`;
  });

  container.appendChild(card);
});