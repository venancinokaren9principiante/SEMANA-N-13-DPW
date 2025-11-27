fetch("nav_bar.html")
.then((response) => response.text())
.then((data) => {
    document.getElementById("navbar").innerHTML = data;
})
.catch((error) =>
    console.error("Error al cargar la barra de navegación:", error)
);


fetch("footer.html")
.then((response) => response.text())
.then((data) => {
    document.getElementById("footer").innerHTML = data;
})
.catch((error) => console.error("Error al cargar el footer:", error));