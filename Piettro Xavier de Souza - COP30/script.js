const lightRadio = document.getElementById("light");
const darkRadio = document.getElementById("dark");

const savedTheme = localStorage.getItem("theme");
 if (savedTheme === "dark") {
    document.body.classList.add("dark");
    darkRadio.checked = true;
} else {
    document.body.classList.remove("dark");
    lightRadio.checked = true;
}

lightRadio.addEventListener("change", () => {
    document.body.classList.remove("dark");
    localStorage.setItem("theme", "light");
});

darkRadio.addEventListener("change", () => {
    document.body.classList.add("dark");
    localStorage.setItem("theme", "dark");
});


function registrar() {
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const checkbox = document.getElementById("cbx-46").checked;

    if (nome === "" || email === "") {
        alert("Preencha Todos os Campos!"); 
    }
    else if (!checkbox) {
    alert ("Aceite a LGPD para continuar!");
    }
    else {
        alert("Registro Realizado Com Sucesso!");
    }
}