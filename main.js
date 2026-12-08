nome = document.getElementById("nome")
botao = document.getElementById("save")
texto = document.getElementById("texto")

botao.addEventListener("click", () => {localStorage.setItem("NOME",nome.value)
texto.textContent = localStorage.getItem("NOME")
})
abe = localStorage.getItem("NOME")
texto.textContent = abe || ""
alert("cococ")