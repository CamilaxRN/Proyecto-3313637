const notas = [
  {
    estudiante: "Valentina Morales",
    curso: "Educación Física",
    periodo: "1P",
    descripcion: "Evaluación práctica de atletismo",
    valor: 100
  },
  {
    estudiante: "Isaias Mendoza",
    curso: "Matemáticas Básicas",
    periodo: "3P",
    descripcion: "Examen parcial de álgebra",
    valor: 96
  },
  {
    estudiante: "Daniel Parra",
    curso: "Inglés A2",
    periodo: "2P",
    descripcion: "Taller de comprensión auditiva",
    valor: 90
  },
  {
    estudiante: "Sofía Castellanos",
    curso: "Ciencias Naturales",
    periodo: "1P",
    descripcion: "Informe de laboratorio celular",
    valor: 94
  },
  {
    estudiante: "Mateo Villalobos",
    curso: "Historia Universal",
    periodo: "2P",
    descripcion: "Ensayo sobre revolución industrial",
    valor: 88
  }
];

const cuerpoTabla = document.querySelector("#tabla-notas tbody");
const mensajeVacio = document.querySelector("#mensaje-vacio");
const buscador = document.querySelector("#buscador-notas");
const filtroPeriodo = document.querySelector("#filtro-periodo");

const modalNota = document.querySelector("#modal-nota");
const btnAbrirModal = document.querySelector("#btn-abrir-modal");
const btnCerrarModal = document.querySelector("#btn-cerrar-modal");
const btnCancelar = document.querySelector("#btn-cancelar");
const formNota = document.querySelector("#form-nota");

function renderizarNotas(lista) {
  cuerpoTabla.innerHTML = "";

  if (lista.length === 0) {
    mensajeVacio.classList.remove("hidden");
    return;
  }

  mensajeVacio.classList.add("hidden");

  lista.forEach((nota) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td class="student-name">${nota.estudiante}</td>
      <td>${nota.curso}</td>
      <td><span class="badge-periodo">${nota.periodo}</span></td>
      <td>${nota.descripcion}</td>
      <td class="valor-nota">${nota.valor}</td>
    `;
    cuerpoTabla.appendChild(fila);
  });
}

function aplicarFiltros() {
  const texto = buscador.value.toLowerCase().trim();
  const periodoSeleccionado = filtroPeriodo.value;

  const filtradas = notas.filter((nota) => {
    const coincideTexto =
      nota.estudiante.toLowerCase().includes(texto) ||
      nota.curso.toLowerCase().includes(texto) ||
      nota.descripcion.toLowerCase().includes(texto);

    const coincidePeriodo =
      periodoSeleccionado === "TODOS" || nota.periodo === periodoSeleccionado;

    return coincideTexto && coincidePeriodo;
  });

  renderizarNotas(filtradas);
}

function abrirModal() {
  modalNota.classList.remove("hidden");
  document.querySelector("#input-estudiante").focus();
}

function cerrarModal() {
  modalNota.classList.add("hidden");
  formNota.reset();
}

buscador.addEventListener("input", aplicarFiltros);
filtroPeriodo.addEventListener("change", aplicarFiltros);

btnAbrirModal.addEventListener("click", abrirModal);
btnCerrarModal.addEventListener("click", cerrarModal);
btnCancelar.addEventListener("click", cerrarModal);

modalNota.addEventListener("click", (e) => {
  if (e.target === modalNota) {
    cerrarModal();
  }
});

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    buscador.focus();
  }
});

formNota.addEventListener("submit", (e) => {
  e.preventDefault();

  const estudiante = document.querySelector("#input-estudiante").value.trim();
  const curso = document.querySelector("#input-curso").value.trim();
  const periodo = document.querySelector("#input-periodo").value;
  const valor = Number(document.querySelector("#input-valor").value);
  const descripcion = document.querySelector("#input-descripcion").value.trim();

  if (!estudiante || !curso || !descripcion || Number.isNaN(valor) || valor < 0 || valor > 100) {
    alert("Por favor completa todos los campos con una nota válida entre 0 y 100.");
    return;
  }

  notas.unshift({
    estudiante,
    curso,
    periodo,
    descripcion,
    valor
  });

  aplicarFiltros();
  cerrarModal();
});

renderizarNotas(notas);