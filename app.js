/**
 * Array de objetos que funciona como nuestra API local de ciudades.
 */
const JapanCitys = [
    {
        Nombre: "Tokio",
        Poblacion: "13,960,000",
        Area: "2,194 km²",
        Imagen_Url: "https://plus.unsplash.com/premium_photo-1661914240950-b0124f20a5c1?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dG9raW98ZW58MHx8MHx8fDA%3D",
        Altitud: "40 m",
        Clima: "Subtropical Húmedo"
    },
    {
        Nombre: "Kioto",
        Poblacion: "1,475,000",
        Area: "827.8 km²",
        Imagen_Url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600",
        Altitud: "47 m",
        Clima: "Templado"
    },
    {
        Nombre: "Osaka",
        Poblacion: "2,691,000",
        Area: "225.2 km²",
        Imagen_Url: "https://images.unsplash.com/photo-1590559899731-a382839e5549?q=80&w=600",
        Altitud: "5 m",
        Clima: "Subtropical Húmedo"
    },
    {
        Nombre: "Sapporo",
        Poblacion: "1,973,000",
        Area: "1,121 km²",
        Imagen_Url: "https://cdn.shopify.com/s/files/1/0273/2638/2160/files/odori-park_480x480.jpg?v=1729764609",
        Altitud: "29 m",
        Clima: "Continental Húmedo"
    },
    {
        Nombre: "Hiroshima",
        Poblacion: "1,199,000",
        Area: "906.7 km²",
        Imagen_Url: "https://asset.japan.travel/image/upload/v1644206103/hiroshima/20201202_shukkeien_garden_05.jpg",
        Altitud: "2 m",
        Clima: "Marítimo"
    },
    {
        Nombre: "Nara",
        Poblacion: "360,310",
        Area: "276.8 km²",
        Imagen_Url: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=600",
        Altitud: "86 m",
        Clima: "Templado Húmedo"
    }
];

/**
 * Función para inicializar la aplicación y mostrar las ciudades.
 */
function cargarCiudades() {
    const container = document.getElementById('japan-city-container');
    
    // Limpia el contenedor por seguridad
    container.innerHTML = "";

    // Recorremos el array de objetos para crear el HTML
    JapanCitys.forEach(ciudad => {
        
        // Crea la estructura de columna (col-md-4 para 3 por fila)

        container.innerHTML += `
            <div class="col-md-4">
                <div class="card h-100 shadow border-0">
                    <img src="${ciudad.Imagen_Url}" class="card-img-top city-img" alt="${ciudad.Nombre}">
                    <div class="card-body">
                        <h4 class="card-title text-primary">${ciudad.Nombre}</h4>
                        <hr>
                        <ul class="list-unstyled">
                            <li><strong>Población:</strong> ${ciudad.Poblacion} hab.</li>
                            <li><strong>Área:</strong> ${ciudad.Area}</li>
                            <li><strong>Altitud:</strong> ${ciudad.Altitud}</li>
                            <li><strong>Clima:</strong> ${ciudad.Clima}</li>
                        </ul>
                    </div>
                    
                </div>
            </div>
        `;
    });
}

// Ejecuta la función al cargar el script
cargarCiudades();