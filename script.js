let listaCarros = [];

function atualizarTabela() {
  const corpoTabela = document.getElementById("tabelaCarros"); // document acessa elementos html
  corpoTabela.innerHTML = ""; // apaga todo conteudo atual dentro da tag tbody

  if (listaCarros.length === 0) {
    // insere ou troca o conteúdo html de dentro de um elemento
    corpoTabela.innerHTML = "<tr><td colspan='6'>nenhum carro cadastrado ainda.</td></tr>";
    return;
  }

  for (let indice = 0; indice < listaCarros.length; indice++) {
    const carro = listaCarros[indice];

    corpoTabela.innerHTML += `
      <tr>
        <td>${carro.placa}</td>
        <td>${carro.horario}</td>
        <td>${carro.comentario}</td>
        <td>${carro.nota}</td>
        <td>${carro.modelo}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editarCarro(${indice})">editar</button>
          <button class="btn btn-danger btn-sm" onclick="excluirCarro(${indice})">excluir</button>
        </td>
      </tr>
    `;
  }
}

function salvarLocalStorage(){
    // localstorage é tipo um db simples dentro do navegador
    localStorage.setItem("Carros Cadastrados", JSON.stringify(listaCarros)); // converte o array em texto
}

function carregarLocalStorage(){
    const dadosSalvos = localStorage.getItem("Carros Cadastrados");
    if (dadosSalvos){
        try {
            listaCarros = JSON.parse(dadosSalvos) // tratamento pra voltar em array
        } catch (e) {
            console.error("Erro ao carregar dados do localStorage:", e);
            listaCarros = [];
        }
    }
}

function adicionarOuEditarCarro(evento){
  evento.preventDefault(); // impede o recarregamento da página

  const indiceEdicao = document.getElementById("indiceEdicao").value;

  const carroNovo = {
    placa: document.getElementById("campoPlaca").value.trim(),
    horario: document.getElementById("campoHorario").value.trim(),
    comentario: document.getElementById("campoComentario").value.trim(),
    nota: document.getElementById("campoNota").value.trim(),
    modelo: document.getElementById("campoModelo").value.trim(),
  };

  if (!carroNovo.placa || !carroNovo.horario) {
    alert("preencha a placa e o horário corretamente.");
    return;
  }

  if (indiceEdicao !== "") {
    listaCarros[parseInt(indiceEdicao)] = carroNovo;
    // Esconde o botão após salvar a edição
    document.getElementById("botaoCancelar").classList.add("oculto"); 
  } else {
    listaCarros.push(carroNovo);
  }

  salvarLocalStorage(); // salva os dados atualizados
  atualizarTabela(); // atualiza a tabela na tela

  // limpa o formulário
  evento.target.reset();
  document.getElementById("indiceEdicao").value = "";
}

function excluirCarro(indice) {
  if (confirm("deseja realmente excluir este carro?")) {
    listaCarros.splice(indice, 1); // remove 1 item da posição i
    salvarLocalStorage();
    atualizarTabela();
  }
}

function editarCarro(indice) {
  const carroSelecionado = listaCarros[indice];
  document.getElementById("campoPlaca").value = carroSelecionado.placa;
  document.getElementById("campoHorario").value = carroSelecionado.horario;
  document.getElementById("campoComentario").value = carroSelecionado.comentario;
  document.getElementById("campoNota").value = carroSelecionado.nota;
  document.getElementById("campoModelo").value = carroSelecionado.modelo;
  document.getElementById("indiceEdicao").value = indice;
  document.getElementById("botaoCancelar").classList.remove("oculto");
}

// cancela a edição e limpa o formulário
function cancelarEdicao() {
  document.getElementById("formCarro").reset();
  document.getElementById("indiceEdicao").value = "";
  document.getElementById("botaoCancelar").classList.add("oculto");
}

// adiciona eventos aos botões
document.getElementById("formCarro").addEventListener("submit", adicionarOuEditarCarro);
document.getElementById("botaoCancelar").addEventListener("click", cancelarEdicao);

carregarLocalStorage();
atualizarTabela();