/* ==============================
    CARRITO
============================== */
let carrito = [];
let total = 0;

function agregarAlCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    total += precio;
    mostrarCarrito();
}

function mostrarCarrito() {
    let lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";

    carrito.forEach((item, index) => {
        let li = document.createElement("li");
        li.textContent = `${item.nombre} - $${item.precio.toFixed(2)}`;

        // botón eliminar
        let btn = document.createElement("button");
        btn.textContent = "❌";
        btn.style.marginLeft = "10px";
        btn.onclick = () => eliminarDelCarrito(index);

        li.appendChild(btn);
        lista.appendChild(li);
    });

    document.getElementById("total").textContent = `$${total.toFixed(2)}`;
    document.getElementById("cart-count").textContent = carrito.length;
}

function eliminarDelCarrito(index) {
    total -= carrito[index].precio;
    carrito.splice(index, 1);
    mostrarCarrito();
}

function vaciarCarrito() {
    carrito = [];
    total = 0;
    mostrarCarrito();
}

/* ==============================
    ABRIR / CERRAR CARRITO
============================== */
const cartBtn = document.getElementById("cartBtn");
const cartSidebar = document.getElementById("cartSidebar");
const closeCart = document.getElementById("closeCart");

cartBtn.addEventListener("click", () => {
    cartSidebar.classList.add("active");
});

closeCart.addEventListener("click", () => {
    cartSidebar.classList.remove("active");
});


/* ==============================
    LOGIN / SIGNUP con localStorage
============================== */
function signup() {
    const user = document.getElementById("signupUser").value;
    const pass = document.getElementById("signupPass").value;

    if(user && pass) {
        localStorage.setItem(user, pass);
        alert("Usuario registrado con éxito ✅");
    } else {
        alert("Por favor llena todos los campos");
    }
}

function login() {
    const user = document.getElementById("loginUser").value;
    const pass = document.getElementById("loginPass").value;

    if(localStorage.getItem(user) === pass) {
        alert("Bienvenido, " + user + " 🎉");
    } else {
        alert("Usuario o contraseña incorrectos ❌");
    }
}
// ================= VALIDACIÓN DE EDAD =================
function enterSite() {
    localStorage.setItem("ageConfirmed", "true");
    document.getElementById("ageModal").style.display = "none";
}

function denySite() {
    alert("Lo sentimos, debes ser mayor de edad para acceder 🚫");
    window.location.href = "https://www.google.com";
}

window.onload = function() {
    if(localStorage.getItem("ageConfirmed") !== "true") {
        document.getElementById("ageModal").style.display = "flex";
    } else {
        document.getElementById("ageModal").style.display = "none";
    }
}

