
document.addEventListener('DOMContentLoaded', () => {
    const cepInput = document.querySelector('#cep');
    const buscarBtn = document.querySelector('#buscarBtn');
    const resultadoDiv = document.querySelector('#resultado');

    buscarBtn.addEventListener('click', consultaEndereco);

    function consultaEndereco() {
        let cep = cepInput.value;
        cep = cep.replace(/\D/g, '');

        if (cep.length !== 8) {
            alert('CEP inválido! Deve conter 8 dígitos.');
            return;
        }

        let url = `https://viacep.com.br/ws/${cep}/json/`;

        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erro na requisição');
                }
                return response.json();
            })
            .then(data => {
                if (data.erro) {
                    alert('CEP não encontrado!');
                    limparResultado();
                } else {
                    console.log(data);
                    mostrarEndereco(data);
                }
            })
            .catch(error => {
                alert('Erro ao buscar o CEP.');
                console.error('Erro:', error);
                limparResultado();
            });
    }

    function mostrarEndereco(dados) {
        resultadoDiv.innerHTML = `
            <p>Logradouro: ${dados.logradouro}</p>
            <p>Bairro: ${dados.bairro}</p>
            <p>Cidade: ${dados.localidade}</p>
            <p>Estado: ${dados.uf}</p>
        `;
    }

    function limparResultado() {
        resultadoDiv.innerHTML = 'Resultado:';
    }
});
