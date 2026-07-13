Techstore Chile - plataforma de comercio electronico
Instalacion y puesta en marcha
(https://github.com/sebitaelmejor03-cmyk/Evaluacion.git)

Ingresa a la carpeta del proyecto:
cd techstore

Instalar dependencias de react:
npm install

levantar el servicio:
npm run dev

Tecnologías Utilizadas:
El ecosistema del proyecto está construido con herramientas modernas de desarrollo web:React (con Vite): Para armar toda la interfaz interactiva usando componentes funcionales y hooks (useState, useEffect).  

JavaScript (ES6): Utilizado para las lógicas avanzadas de los filtros por categoría (.filter()) y el ordenamiento dinámico por precios (.sort()).  CSS3 Nativo: Maquetación limpia con Flexbox y CSS Grid para la vitrina adaptativa, sin usar librerías de diseño pesadas.  

Mongoose & Formato JSON: Estructuración de datos en un archivo productos.json modelado de forma NoSQL, preparado para migrar directo a colecciones de MongoDB.  

Git y GitHub: Control de versiones optimizado usando .gitignore para omitir la carga pesada de dependencias en la nube.  


Características Principales del Proyecto
Buscador en Tiempo Real: Filtra los productos de forma instantánea a medida que escribes, ignorando mayúsculas y minúsculas.  

Filtros por Categoría: Botones interactivos que seleccionan familias de productos (Notebooks, Smartphones, Monitores, Accesorios) cambiando de color dinámicamente.  

Ordenamiento de Precios: Menú desplegable que acomoda los productos de "Menor a Mayor" y viceversa de forma no destructiva.  

Carrito de Compras Reactivo: Suma y actualiza el contador de la barra superior al presionar "Agregar", mostrando una alerta flotante (Toast) de confirmación.  

Modo Oscuro (Dark Mode): Interruptor flotante que invierte los colores de la tienda de forma fluida para mejorar la navegación nocturna.  

Diseño Responsivo: Adaptación completa a pantallas de celulares mediante Media Queries, ordenando el contenido en una sola columna vertical limpia

