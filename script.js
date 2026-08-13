/* =========================================================
   CODEMASTER
   JAVASCRIPT PRINCIPAL
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log("🚀 CodeMaster iniciado");


    /* =====================================================
       ELEMENTOS
       ===================================================== */

    const themeButton =
        document.getElementById("themeButton");

    const technologyGrid =
        document.getElementById("technologyGrid");

    const technologySearch =
        document.getElementById("technologySearch");

    const clearSearch =
        document.getElementById("clearSearch");

    const technologyCount =
        document.getElementById("technologyCount");

    const emptyState =
        document.getElementById("emptyState");

    const filterButtons =
        document.querySelectorAll(".filter-button");

    const modal =
        document.getElementById("techModal");

    const closeModal =
        document.getElementById("closeModal");

    const modalTitle =
        document.getElementById("modalTitle");

    const modalLabel =
        document.getElementById("modalLabel");

    const modalLevel =
        document.getElementById("modalLevel");

    const modalDescription =
        document.getElementById("modalDescription");

    const modalUses =
        document.getElementById("modalUses");

    const modalCode =
        document.getElementById("modalCode");


    /* =====================================================
       VARIABLES
       ===================================================== */

    let technologies = [];

    let currentFilter = "Todas";

    let currentSearch = "";


    /* =====================================================
       CARGAR DATA.JSON
       ===================================================== */

    async function loadTechnologies() {

        try {

            const response =
                await fetch("./data.json");

            if (!response.ok) {

                throw new Error(
                    "No se pudo cargar data.json"
                );

            }

            const data =
                await response.json();

            technologies =
                data.tecnologias || [];

            renderTechnologies();

            console.log(
                `✅ ${technologies.length} tecnologías cargadas`
            );

        } catch (error) {

            console.error(
                "Error cargando data.json:",
                error
            );

            technologyCount.textContent =
                "No se pudieron cargar las tecnologías.";

        }

    }


    /* =====================================================
       OBTENER ICONO
       ===================================================== */

    function getTechnologyIcon(name) {

        const icons = {

            "HTML": "</>",

            "CSS": "#",

            "JavaScript": "JS",

            "TypeScript": "TS",

            "Vite": "V",

            "Node.js": "N",

            "Git": "Git",

            "APIs": "API",

            "Bases de datos": "DB",

            "Three.js": "3D",

            "WebSockets": "WS"

        };

        return icons[name] || "DEV";

    }


    /* =====================================================
       GENERAR CÓDIGO DE EJEMPLO
       ===================================================== */

    function getExampleCode(name) {

        const examples = {

            "HTML":
`<!DOCTYPE html>

<html>

<head>
    <title>Mi página</title>
</head>

<body>

    <h1>Hola mundo</h1>

    <p>
        Mi primera página web.
    </p>

</body>

</html>`,

            "CSS":
`body {
    background: #f5f7ff;
    color: #182033;
}

h1 {
    color: #6c63ff;
}`,

            "JavaScript":
`const boton =
    document.querySelector("button");

boton.addEventListener(
    "click",
    () => {
        alert("Hola mundo");
    }
);`,

            "TypeScript":
`function saludar(
    nombre: string
): string {

    return "Hola " + nombre;
}

console.log(
    saludar("Programador")
);`,

            "Vite":
`npm create vite@latest

npm install

npm run dev`,

            "Node.js":
`const http = require("http");

const server =
    http.createServer(
        (req, res) => {
            res.end(
                "Servidor funcionando"
            );
        }
    );

server.listen(3000);`,

            "Git":
`git init

git add .

git commit -m "Primer commit"

git status`,

            "APIs":
`fetch(
    "https://api.example.com/data"
)
    .then(response =>
        response.json()
    )
    .then(data => {
        console.log(data);
    });`,

            "Bases de datos":
`SELECT *
FROM usuarios
WHERE progreso > 50;`,

            "Three.js":
`const scene =
    new THREE.Scene();

const camera =
    new THREE.PerspectiveCamera(
        75,
        width / height,
        0.1,
        1000
    );`,

            "WebSockets":
`const socket =
    new WebSocket(
        "wss://servidor.com"
    );

socket.onmessage =
    event => {
        console.log(event.data);
    };`

        };

        return (
            examples[name] ||
            "// Ejemplo próximamente..."
        );

    }


    /* =====================================================
       FILTRAR TECNOLOGÍAS
       ===================================================== */

    function getFilteredTechnologies() {

        return technologies.filter(technology => {

            const matchesFilter =
                currentFilter === "Todas" ||
                technology.nivel === currentFilter;

            const search =
                currentSearch
                    .trim()
                    .toLowerCase();

            const matchesSearch =
                !search ||
                technology.nombre
                    .toLowerCase()
                    .includes(search) ||
                technology.categoria
                    .toLowerCase()
                    .includes(search);

            return (
                matchesFilter &&
                matchesSearch
            );

        });

    }


    /* =====================================================
       CREAR TARJETA
       ===================================================== */

    function createTechnologyCard(technology) {

        const article =
            document.createElement("article");

        article.className =
            "technology-card";


        const icon =
            document.createElement("div");

        icon.className =
            "technology-icon";

        icon.textContent =
            getTechnologyIcon(
                technology.nombre
            );


        const level =
            document.createElement("span");

        level.className =
            "technology-level";

        level.textContent =
            `${technology.categoria} · ${technology.nivel}`;


        const title =
            document.createElement("h3");

        title.textContent =
            technology.nombre;


        const description =
            document.createElement("p");

        description.textContent =
            technology.descripcion;


        const button =
            document.createElement("button");

        button.className =
            "learn-button";

        button.type =
            "button";

        button.textContent =
            "Aprender →";


        button.addEventListener(
            "click",
            () => {

                openTechnology(
                    technology
                );

            }
        );


        article.appendChild(icon);

        article.appendChild(level);

        article.appendChild(title);

        article.appendChild(description);

        article.appendChild(button);


        return article;

    }


    /* =====================================================
       MOSTRAR TECNOLOGÍAS
       ===================================================== */

    function renderTechnologies() {

        const filtered =
            getFilteredTechnologies();


        technologyGrid.innerHTML = "";


        filtered.forEach(
            technology => {

                const card =
                    createTechnologyCard(
                        technology
                    );

                technologyGrid.appendChild(card);

            }
        );


        technologyCount.textContent =
            filtered.length === 1
                ? "Mostrando 1 tecnología"
                : `Mostrando ${filtered.length} tecnologías`;


        if (filtered.length === 0) {

            emptyState.classList.add(
                "show"
            );

        } else {

            emptyState.classList.remove(
                "show"
            );

        }


        animateCards();

    }


    /* =====================================================
       ANIMACIÓN TARJETAS
       ===================================================== */

    function animateCards() {

        const cards =
            document.querySelectorAll(
                ".technology-card"
            );


        cards.forEach(
            (card, index) => {

                card.style.opacity = "0";

                card.style.transform =
                    "translateY(20px)";


                setTimeout(
                    () => {

                        card.style.opacity = "1";

                        card.style.transform =
                            "translateY(0)";

                    },
                    index * 45
                );

            }
        );

    }


    /* =====================================================
       BUSCADOR
       ===================================================== */

    technologySearch.addEventListener(
        "input",
        event => {

            currentSearch =
                event.target.value;

            renderTechnologies();

        }
    );


    clearSearch.addEventListener(
        "click",
        () => {

            technologySearch.value = "";

            currentSearch = "";

            technologySearch.focus();

            renderTechnologies();

        }
    );


    /* =====================================================
       FILTROS
       ===================================================== */

    filterButtons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    filterButtons.forEach(
                        item => {

                            item.classList.remove(
                                "active"
                            );

                        }
                    );


                    button.classList.add(
                        "active"
                    );


                    currentFilter =
                        button.dataset.filter;


                    renderTechnologies();

                }
            );

        }
    );


    /* =====================================================
       ABRIR MODAL
       ===================================================== */

    function openTechnology(
        technology
    ) {

        modalLabel.textContent =
            technology.categoria;

        modalTitle.textContent =
            technology.nombre;

        modalLevel.textContent =
            technology.nivel;

        modalDescription.textContent =
            technology.descripcion;


        modalUses.innerHTML = "";


        if (
            Array.isArray(
                technology.usos
            )
        ) {

            technology.usos.forEach(
                use => {

                    const li =
                        document.createElement(
                            "li"
                        );

                    li.textContent =
                        use;

                    modalUses.appendChild(
                        li
                    );

                }
            );

        }


        modalCode.textContent =
            getExampleCode(
                technology.nombre
            );


        modal.classList.add(
            "active"
        );

        modal.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.style.overflow =
            "hidden";

    }


    /* =====================================================
       CERRAR MODAL
       ===================================================== */

    function closeTechnologyModal() {

        modal.classList.remove(
            "active"
        );

        modal.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.style.overflow =
            "";

    }


    closeModal.addEventListener(
        "click",
        closeTechnologyModal
    );


    modal.addEventListener(
        "click",
        event => {

            if (
                event.target === modal
            ) {

                closeTechnologyModal();

            }

        }
    );


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                modal.classList.contains(
                    "active"
                )
            ) {

                closeTechnologyModal();

            }

        }
    );


    /* =====================================================
       TEMA OSCURO / CLARO
       ===================================================== */

    const savedTheme =
        localStorage.getItem(
            "codemaster-theme"
        );


    if (
        savedTheme === "dark"
    ) {

        document.body.classList.add(
            "light-mode"
        );

        themeButton.textContent =
            "☀️";

    }


    themeButton.addEventListener(
        "click",
        () => {

            document.body.classList.toggle(
                "light-mode"
            );


            const darkMode =
                document.body.classList.contains(
                    "light-mode"
                );


            if (darkMode) {

                themeButton.textContent =
                    "☀️";

                localStorage.setItem(
                    "codemaster-theme",
                    "dark"
                );

            } else {

                themeButton.textContent =
                    "🌙";

                localStorage.setItem(
                    "codemaster-theme",
                    "light"
                );

            }

        }
    );


    /* =====================================================
       NAVEGACIÓN SUAVE
       ===================================================== */

    document.querySelectorAll(
        '.nav-menu a[href^="#"]'
    ).forEach(
        link => {

            link.addEventListener(
                "click",
                event => {

                    event.preventDefault();


                    const target =
                        document.querySelector(
                            link.getAttribute(
                                "href"
                            )
                        );


                    if (target) {

                        target.scrollIntoView({
                            behavior: "smooth"
                        });

                    }

                }
            );

        }
    );


    /* =====================================================
       EFECTO VENTANA DE CÓDIGO
       ===================================================== */

    const codeWindow =
        document.querySelector(
            ".code-window"
        );


    if (codeWindow) {

        codeWindow.addEventListener(
            "mousemove",
            event => {

                const rect =
                    codeWindow.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;

                const y =
                    event.clientY -
                    rect.top;


                const rotateY =
                    ((x / rect.width) - 0.5) * 5;

                const rotateX =
                    ((y / rect.height) - 0.5) * -5;


                codeWindow.style.transform =
                    `perspective(1200px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)`;

            }
        );


        codeWindow.addEventListener(
            "mouseleave",
            () => {

                codeWindow.style.transform =
                    `perspective(1200px)
                     rotateY(-4deg)`;

            }
        );

    }


    /* =====================================================
       INICIAR
       ===================================================== */

    loadTechnologies();

});
