const container = document.getElementById('container-alunos');
const form = document.getElementById('form-aluno');
const apiURL = 'https://68bed47b9c70953d96edc545.mockapi.io/alunos';

// Carregar alunos
const carregarAlunos = () => {
    fetch(apiURL)
        .then(res => res.json())
        .then(alunos => {
            container.innerHTML = '';
            alunos.forEach(aluno => {
                const card = `
          <div class="card">
            <img src="${aluno.foto}" alt="Foto de ${aluno.nome}">
            <div class="card-content">
              <h2>${aluno.nome}</h2>
              <p><strong>Telefone:</strong> ${aluno.telefone}</p>
              <p><strong>Cidade:</strong> ${aluno.cidade}</p>
            </div>
          </div>
        `;
                container.innerHTML += card;
            });
        })
        .catch(err => {
            container.innerHTML = `<p>Erro ao carregar alunos.</p>`;
            console.error(err);
        });
};

// Enviar novo aluno
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const novoAluno = {
        nome: document.getElementById('nome').value,
        cidade: document.getElementById('cidade').value,
        telefone: document.getElementById('telefone').value,
        foto: document.getElementById('foto').value   // <- corrigido
    };

    fetch(apiURL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novoAluno)
    })
        .then(res => res.json())
        .then(() => {
            form.reset();      // limpa o formulário
            carregarAlunos();  // recarrega a lista
        })
        .catch(err => console.error('Erro ao cadastrar aluno:', err));
});

document.addEventListener('DOMContentLoaded', carregarAlunos);
