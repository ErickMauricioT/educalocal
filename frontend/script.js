let materiais = []

function criarCard(m) {
  return `
    <div class="card">
      <div>
        <h3>${m.title}</h3>
        <p>${m.description}</p>
        <div class="meta">Categoria: ${m.category}</div>
      </div>
      <a class="btn" href="${m.link}" target="_blank">Acessar conteúdo</a>
    </div>
  `
}

function render(lista) {
  document.getElementById("lista").innerHTML =
    lista.map(criarCard).join("")
}

function carregar() {
  fetch("/materials")
    .then(res => res.json())
    .then(data => {
      materiais = data
      render(data)
    })
}

function buscar(texto) {
  const filtrado = materiais.filter(m =>
    m.title.toLowerCase().includes(texto.toLowerCase())
  )
  render(filtrado)
}

carregar()