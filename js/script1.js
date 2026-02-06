const racasPorTipo = {
  cachorro: ["Labrador", "Poodle", "Bulldog", "Vira-lata"],
  gato: ["Siamês", "Persa", "Maine Coon", "Vira-lata"],
  passaro: ["Canário", "Papagaio", "Calopsita", "Periquito"]
};

function atualizarRacas() {
  const tipo = document.getElementById("tipo").value;
  const racaSelect = document.getElementById("raca");

  racaSelect.innerHTML = "";

  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = "Selecione uma raça";
  defaultOption.disabled = true;
  defaultOption.selected = true;
  racaSelect.appendChild(defaultOption);

  if (racasPorTipo[tipo]) {
    racasPorTipo[tipo].forEach(raca => {
      const option = document.createElement("option");
      option.value = raca.toLowerCase();
      option.textContent = raca;
      racaSelect.appendChild(option);
    });
    racaSelect.disabled = false;
  } else {
    racaSelect.disabled = true;
  }
}

function cadastrar() {
  const form = document.getElementById("formCadastro");
  const dados = new FormData(form);

  const pessoa = {
    nome: dados.get("nomePessoa"),
    senha: dados.get("senha"),
    email: dados.get("email"),
    idade: dados.get("idadePessoa"),
    cpf: dados.get("cpf"),
    genero: dados.get("generoPessoa")
  };

  const animal = {
    nome: dados.get("nomeAnimal") || null,
    idade: dados.get("idadeAnimal") || null,
    genero: dados.get("generoAnimal") || null,
    tipo: dados.get("tipoAnimal") || null,
    raca: dados.get("racaAnimal") || null
  };

  console.log("Pessoa:", pessoa);
  console.log("Animal (opcional):", animal);

  alert("Cadastro realizado com sucesso!");
  return false; // impede recarregamento da página
}
