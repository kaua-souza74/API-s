const buscarBtn = document.getElementById('buscar-btn');
const nomeInput = document.getElementById('nome-input');
const cardsWrapper = document.getElementById('cards-wrapper');

// Função para buscar gênero pelo nome
async function buscarGenero() {
  const nome = nomeInput.value.trim();
  if (!nome) return alert("Digite um nome!");

  try {
    const response = await fetch(`https://api.genderize.io/?name=${encodeURIComponent(nome)}`);
    const data = await response.json();

    cardsWrapper.innerHTML = '';

    const genero = data.gender ? data.gender : "Desconhecido";
    const probabilidade = data.probability ? Math.round(data.probability * 100) : 0;
    const icon = genero === "male" ? "👨" : genero === "female" ? "👩" : "❓";

    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="gender-icon">${icon}</div>
      <h2>${data.name}</h2>
      <p>Gênero: ${genero}</p>
      <p>Probabilidade: ${probabilidade}%</p>
    `;

    cardsWrapper.appendChild(card);

  } catch (err) {
    console.error(err);
    cardsWrapper.innerHTML = `<p>Erro ao buscar gênero. Tente novamente.</p>`;
  }
}

buscarBtn.addEventListener('click', buscarGenero);
nomeInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') buscarGenero();
});