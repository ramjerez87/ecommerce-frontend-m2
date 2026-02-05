document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. BASE DE DATOS DE PRODUCTOS (Array de Objetos) ---
    const productos = [
        {
            id: 1,
            nombre: "Traje Espacial MK-V",
            descripcion: "Resistente a radiación y con WiFi integrado.",
            precio: 4500,
            imagen: "assets/img/traje_espacial.jpg" // Asegúrate que la ruta sea correcta
        },
        {
            id: 2,
            nombre: "Pizza Deshidratada",
            descripcion: "Sabor napolitano. Solo agrega una gota de agua.",
            precio: 15,
            imagen: "assets/img/pizza_deshidratada.jpg"
        },
        {
            id: 3,
            nombre: "Botas Anti-Gravedad",
            descripcion: "Camina por el techo como si nada.",
            precio: 320,
            imagen: "assets/img/botas_gravedad.jpg" // Si no tienes imagen, usa: https://placehold.co/400x300
        },
        // ¡Puedes agregar más productos aquí fácilmente!
        {
            id: 4,
            nombre: "Tanque de Oxígeno",
            descripcion: "Aire puro de los Alpes envasado al vacío.",
            precio: 150,
            imagen: "assets/img/tanque_oxigeno.png"
        }
    ];

    // --- 2. LOGICA DEL CARRITO (Estado) ---
    let cuentaCarrito = localStorage.getItem('carritoCuenta') ? parseInt(localStorage.getItem('carritoCuenta')) : 0;
    const contadorDOM = document.getElementById('carrito-contador');

    function actualizarContador() {
        if(contadorDOM) {
            contadorDOM.textContent = cuentaCarrito;
        }
    }
    
    // Inicializar contador al cargar
    actualizarContador();


    // --- 3. FUNCIÓN PARA RENDERIZAR (Pintar) LOS PRODUCTOS ---
    const contenedor = document.getElementById('contenedor-productos');

    function renderizarProductos() {
        // Limpiamos el contenedor por si acaso
        contenedor.innerHTML = "";

        // Recorremos el array de productos
        productos.forEach((producto) => {
            // Creamos el HTML de la card usando Template Strings (``)
            const cardHTML = `
                <div class="col-12 col-md-6 col-lg-4">
                    <div class="card h-100 shadow-sm">
                        <img src="${producto.imagen}" class="card-img-top img-producto-card" alt="${producto.nombre}">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">${producto.nombre}</h5>
                            <p class="card-text">${producto.descripcion}</p>
                            <p class="h5 text-primary mb-3">$${producto.precio}</p>
                            <div class="mt-auto">
                                <a href="detalle.html?id=${producto.id}" class="btn btn-outline-secondary w-100 mb-2">Ver más</a>
                                <button class="btn btn-primary w-100 btn-agregar" data-id="${producto.id}">Agregar al carrito</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            // Inyectamos el HTML en el contenedor
            contenedor.innerHTML += cardHTML;
        });

        // IMPORTANTE: Ahora que los botones existen en el DOM, les agregamos el evento click
        agregarEventosBotones();
    }

    // --- 4. AGREGAR EVENTOS A LOS BOTONES DINÁMICOS ---
    function agregarEventosBotones() {
        const botones = document.querySelectorAll('.btn-agregar');
        
        botones.forEach((boton) => {
            boton.addEventListener('click', () => {
                cuentaCarrito++;
                localStorage.setItem('carritoCuenta', cuentaCarrito);
                actualizarContador();
                alert('Producto agregado al carrito 🚀');
            });
        });
    }

    // Ejecutamos la renderización inicial
    renderizarProductos();
});