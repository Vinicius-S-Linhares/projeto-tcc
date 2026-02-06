function login() {
    const email = document.getElementById("emailLogin").value;
    const senha = document.getElementById("senhaLogin").value;
    const cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];

    const cadastro = cadastros.find(c => c.email === email && c.senha === senha);

    if (cadastro) {
        mostrarPerfil(cadastro);
        document.querySelector(".login-container").style.display = "none";
        document.getElementById("perfilContainer").style.display = "block";
        document.getElementById("mensagemErro").textContent = "";
    } else {
        document.getElementById("mensagemErro").textContent = "Email ou senha incorretos.";
    }
}

function mostrarPerfil(cadastro) {
    const perfilLista = document.getElementById("perfilLista");

    perfilLista.innerHTML = `
        <div class="cadastro-item">
            <h2>ID ${cadastro.id} - 
                <span class="editable" data-key="nomePessoa">${cadastro.nomePessoa}</span>
            </h2>

            <h3>Dados da Pessoa</h3>
            <p><strong>Email:</strong> <span class="editable" data-key="email">${cadastro.email}</span></p>
            <p><strong>Senha:</strong> <span class="editable" data-key="senha">${cadastro.senha}</span></p>
            <p><strong>Idade:</strong> <span class="editable" data-key="idadePessoa">${cadastro.idadePessoa}</span></p>
            <p><strong>CPF:</strong> <span class="editable" data-key="cpf">${cadastro.cpf}</span></p>
            <p><strong>Gênero:</strong> <span class="editable" data-key="generoPessoa">${cadastro.generoPessoa}</span></p>

            <h3>Informações do Animal</h3>
            <p><strong>Nome:</strong> <span class="editable" data-key="nomeAnimal">${cadastro.nomeAnimal || 'Não informado'}</span></p>
            <p><strong>Idade:</strong> <span class="editable" data-key="idadeAnimal">${cadastro.idadeAnimal || 'Não informado'}</span></p>
            <p><strong>Gênero:</strong> <span class="editable" data-key="generoAnimal">${cadastro.generoAnimal || 'Não informado'}</span></p>
            <p><strong>Tipo:</strong> <span class="editable" data-key="tipoAnimal">${cadastro.tipoAnimal || 'Não informado'}</span></p>
            <p><strong>Raça:</strong> <span class="editable" data-key="racaAnimal">${cadastro.racaAnimal || 'Não informado'}</span></p>
            <p><strong>Peso:</strong> <span class="editable" data-key="pesoAnimal">${cadastro.pesoAnimal || 'Não informado'} kg</span></p>

            <h3>Histórico Médico</h3>
            <p><strong>Vacinas:</strong> <span class="editable" data-key="vacinas">${cadastro.vacinas || 'Nenhuma informada'}</span></p>
            <p><strong>Doenças / Observações:</strong> <span class="editable" data-key="doencas">${cadastro.doencas || 'Nenhuma informada'}</span></p>

            <div class="acoes-cadastro">
                <button class="edit-btn" onclick="editarPerfil(${cadastro.id})">Editar</button>
                <button class="delete-btn" onclick="deletarPerfil(${cadastro.id})">Deletar</button>
            </div>
        </div>
    `;
}

function editarPerfil(id) {
    const cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];
    const index = cadastros.findIndex(c => c.id === id);

    if (index === -1) return;

    const perfilSpans = document.querySelectorAll(".editable");

    perfilSpans.forEach(span => {
        const key = span.getAttribute("data-key");
        const novoValor = prompt(`Editar ${key}`, span.textContent);

        if (novoValor !== null && novoValor.trim() !== "") {
            span.textContent = novoValor;
            cadastros[index][key] = novoValor;
        }
    });

    localStorage.setItem("cadastros", JSON.stringify(cadastros));
    alert("Perfil atualizado com sucesso!");
}

function deletarPerfil(id) {
    if (!confirm("Tem certeza que deseja deletar seu perfil? Esta ação não pode ser desfeita.")) return;

    let cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];
    cadastros = cadastros.filter(c => c.id !== id);

    localStorage.setItem("cadastros", JSON.stringify(cadastros));

    logout();
    alert("Perfil deletado com sucesso.");
}

function logout(id) {
    document.querySelector(".login-container").style.display = "block";
    document.getElementById("perfilContainer").style.display = "none";

    document.getElementById("emailLogin").value = "";
    document.getElementById("senhaLogin").value = "";
}
document.getElementById("loginBtn").addEventListener("click", login);