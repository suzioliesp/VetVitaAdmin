// Firebase SDK via CDN
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js';
import {
  getFirestore,
  collection,
  query,
  where,
  getDocs
} from 'https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js';

// Mesmo firebaseConfig do script.js
const firebaseConfig = {
  apiKey: "AIzaSyBoZIZD4d37gppgikpFSr-OiXrsUVxLiYg",
  authDomain: "vetvita-admin.firebaseapp.com",
  projectId: "vetvita-admin",
  storageBucket: "vetvita-admin.firebasestorage.app",
  messagingSenderId: "741459784440",
  appId: "1:741459784440:web:8da7d1f026f71fd2d5410d"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Recupera quem fez login
const vetEmail = localStorage.getItem('vetEmail');
const vetNome = localStorage.getItem('vetNome');

if (!vetEmail) {
  // Se alguém tentar entrar direto no painel sem login, manda de volta
  window.location.href = 'index.html';
}

const tituloVet = document.getElementById('titulo-vet');
const infoVet = document.getElementById('info-vet');
const listaConsultas = document.getElementById('lista-consultas');

if (tituloVet) {
  tituloVet.textContent = vetNome
    ? `Painel do(a) Dr(a). ${vetNome}`
    : 'Painel do Veterinário';
}

if (infoVet) {
  infoVet.textContent = `Você está vendo as consultas associadas ao email ${vetEmail}.`;
}

async function carregarConsultas() {
  try {
    const colRef = collection(db, 'consultas');
    const q = query(colRef, where('vetEmail', '==', vetEmail));
    const snap = await getDocs(q);

    if (snap.empty) {
      listaConsultas.innerHTML =
        '<p>Não há consultas cadastradas para este profissional.</p>';
      return;
    }

    listaConsultas.innerHTML = '';

    snap.forEach((docSnap) => {
      const c = docSnap.data();
      const status = (c.status || 'pendente').toLowerCase();

      const card = document.createElement('div');
      card.className = 'consulta-card';

      card.innerHTML = `
        <div class="consulta-card-header">
          <span>${c.tipo || 'Consulta'}</span>
          <span class="consulta-status ${status}">${status}</span>
        </div>
        <p><strong>Data/Hora:</strong> ${c.dataHora || '-'}</p>
        <p><strong>Tutor:</strong> ${c.tutorNome || '-'}</p>
        <p><strong>Animal:</strong> ${c.animalNome || '-'}</p>
        ${c.observacoes ? `<p><strong>Observações:</strong> ${c.observacoes}</p>` : ''}
      `;

      listaConsultas.appendChild(card);
    });
  } catch (error) {
    console.error(error);
    listaConsultas.innerHTML =
      '<p>Ocorreu um erro ao carregar as consultas. Tente novamente.</p>';
  }
}

carregarConsultas();

// BOTÃO DE LOGOUT
const logoutBtn = document.getElementById('logout-btn');

if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    // Remove dados do veterinário logado
    localStorage.removeItem('vetEmail');
    localStorage.removeItem('vetNome');

    // (Opcional) alerta
    alert("Sessão encerrada.");

    // Volta para a página inicial
    window.location.href = 'index.html';
  });
}
