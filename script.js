// LISTA DOS 20 PROJETOS COM GERADOR AUTOMÁTICO DE AVATAR (FOTO DE PERFIL TECH)
const alunos = [
  { id: 1, nome: "Gabriel Limas Carvalho", link: "https://gabriellimascarvalho-png.github.io/FlashCardsTags/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Gabriel" },
  { id: 2, nome: "Camila Nogas", link: "https://camilanogas-a11y.github.io/flashcards/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Camila" },
  { id: 3, nome: "Izabel V.", link: "https://pizabel-glitch.github.io/Ceias-Card/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Izabel" },
  { id: 4, nome: "Maria Vitória Rodrigues", link: "https://mariavitoriarodrigues27-web.github.io/Tags/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=MariaV" },
  { id: 5, nome: "Maria Mudik", link: "https://mariamudik.github.io/flashcards_vs.code/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=MariaM" },
  { id: 6, nome: "Amanda", link: "https://amandadlg.github.io/tags/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Amanda" },
  { id: 7, nome: "Sandra", link: "https://santossandra03-boop.github.io/Flashcard-Trabalho/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Sandra" },
  { id: 8, nome: "Larissa Cardoso Lage", link: "https://larissacardosolage-hub.github.io/Flashcards-das-tags/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Larissa" },
  { id: 9, nome: "Kamilly Cogute", link: "https://kamillycogute-stack.github.io/Flash-cards-pedag-gicos/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Kamilly" },
  { id: 10, nome: "Laura Paim", link: "https://laurapaimsa-blip.github.io/flash-cards-tags/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Laura" },
  { id: 11, nome: "Manoela Santos Cruz", link: "https://manoelasantoscruz-dot.github.io/ProjetoPedagogico-estrurapagnasdeinternet-manoelaCEIAS/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Manoela" },
  { id: 12, nome: "Murillo Pesniaki", link: "https://murillopesniaki-afk.github.io/FlashCardTagsss/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Murillo" },
  { id: 13, nome: "Rhyan Marcelino", link: "https://rhyanmarcelino-tech.github.io/flashcardstag/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Rhyan" },
  { id: 14, nome: "Davi Paulik", link: "https://davipaulik-star.github.io/flashcards/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Davi" },
  { id: 15, nome: "R. Baqueta", link: "https://rbaqueta-maker.gthub.io/tags", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Baqueta" },
  { id: 16, nome: "Erike Proença", link: "https://erikeproenca-rgb.github.io/ensinovscode/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Erike" },
  { id: 17, nome: "João Vitor", link: "https://joaoribeiromiranda-crypto.github.io/TAGS/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Dev17" },
  { id: 18, nome: "Gabriel Gomes", link: "https://gabrielgomes1701.github.io/paginfo/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Dev18" },
  { id: 19, nome: "Mariany", link: "https://amariany-cpu.github.io/FLASHCARDS2.0/", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Dev19" },
];

// NAVEGAÇÃO DE ENTRADA E SAÍDA DA CAPA
document.getElementById('btn-enter').addEventListener('click', () => {
  document.getElementById('welcome-screen').classList.add('hide');
  const mainContent = document.getElementById('main-content');
  mainContent.classList.remove('hidden-content');
  mainContent.classList.add('visible-content');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('btn-back-home').addEventListener('click', () => {
  document.getElementById('welcome-screen').classList.remove('hide');
  const mainContent = document.getElementById('main-content');
  mainContent.classList.remove('visible-content');
  mainContent.classList.add('hidden-content');
});

// GERAR OS 20 CARDS DOS PROJETOS NA GRADE DE 2 ANDARES
function renderProjects() {
  const container = document.getElementById("projects-grid");
  container.innerHTML = "";

  alunos.forEach((aluno) => {
    const card = document.createElement("div");
    card.className = "project-card";

    const hasLink = aluno.link !== "#";

    card.innerHTML = `
      <button class="star-btn" onclick="toggleStar(this)" title="Favoritar Projeto">★</button>
      <div class="avatar-box">
        <img src="${aluno.avatar}" alt="Avatar de ${aluno.nome}">
      </div>
      <span class="card-number">PROJETO #${String(aluno.id).padStart(2, '0')}</span>
      <h4>${aluno.nome}</h4>
      ${hasLink 
        ? `<button onclick="openProjectModal('${aluno.nome}', '${aluno.link}')" class="open-modal-btn">Visualizar Projeto 🚀</button>` 
        : `<span style="font-size:0.8rem; color:#777; margin-top:auto;">(Link Pendente)</span>`}
    `;

    container.appendChild(card);
  });
}

// FUNCIONALIDADE DO MODAL (VISUALIZAR PROJETO SEM SAIR)
function openProjectModal(nome, url) {
  document.getElementById('modal-title').textContent = `Projeto: ${nome}`;
  document.getElementById('project-iframe').src = url;
  document.getElementById('modal-external-link').href = url;
  document.getElementById('project-modal').classList.remove('hidden-modal');
}

function closeProjectModal() {
  document.getElementById('project-modal').classList.add('hidden-modal');
  document.getElementById('project-iframe').src = '';
}

// MODO FOTOSSENSÍVEL / ACESSIBILIDADE
function togglePhotosensitiveMode(enabled) {
  const themeBox = document.getElementById('theme-selector-box');
  if (enabled) {
    document.body.classList.add('photosensitive');
    themeBox.style.opacity = '0.3';
    themeBox.style.pointerEvents = 'none';
  } else {
    document.body.classList.remove('photosensitive');
    themeBox.style.opacity = '1';
    themeBox.style.pointerEvents = 'auto';
  }
}

// SELEÇÃO DE TEMAS
function changeTheme(themeName) {
  if (document.body.classList.contains('photosensitive')) return;
  document.body.setAttribute('data-theme', themeName);
  document.querySelectorAll('.theme-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector(`.theme-${themeName}`).classList.add('active');
}

// MODO FAVORITAR (ESTRELA)
function toggleStar(btn) {
  btn.classList.toggle("active");
}

// ANIMAÇÃO DE FUNDO MATRIX
function initMatrixBg() {
  const canvas = document.getElementById('code-bg');
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const characters = '01<>/{}[]HTMLCSSJS';
  const fontSize = 14;
  const columns = canvas.width / fontSize;
  const drops = Array(Math.floor(columns)).fill(1);

  function draw() {
    if (document.body.classList.contains('photosensitive')) return;

    ctx.fillStyle = 'rgba(5, 5, 15, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim();
    ctx.fillStyle = primaryColor || '#00f0ff';
    ctx.font = fontSize + 'px "Fira Code", monospace';

    for (let i = 0; i < drops.length; i++) {
      const text = characters.charAt(Math.floor(Math.random() * characters.length));
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  setInterval(draw, 33);
}

window.addEventListener('resize', () => {
  const canvas = document.getElementById('code-bg');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

window.onload = () => {
  renderProjects();
  initMatrixBg();
};