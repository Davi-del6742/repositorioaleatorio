nome = document.getElementById("nome")
botao = document.getElementById("save")
texto = document.getElementById("texto")
remo = document.getElementById("remove")

botao.addEventListener("click", () => {localStorage.setItem("NOME",nome.value)
texto.textContent = localStorage.getItem("NOME")
})
abe = localStorage.getItem("NOME")
texto.textContent = abe || ""

remo.addEventListener("click", () => {localStorage.removeItem("NOME")
  texto.textContent = ""
})
