
const dataCurenta = new Date();
console.log("Pagina a fost accesată la:", dataCurenta.toLocaleString());



const imagini = document.querySelectorAll("img");

imagini.forEach(function (imagine) {
    imagine.addEventListener("mouseenter", function () {
        imagine.style.borderColor = "red";
    });

    imagine.addEventListener("mouseleave", function () {
        imagine.style.borderColor = "blue";
    });
});


const imaginiMonitorizare = document.querySelectorAll(".monitorizare img");

imaginiMonitorizare.forEach(function (imagine) {
    imagine.addEventListener("click", function () {
        alert("Ai selectat o imagine de monitorizare a resurselor!");
    });
});
