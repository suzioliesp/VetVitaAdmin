// Firebase SDK via CDN (modular)
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js';
import { getFirestore, doc, getDoc } from 'https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js';


const firebaseConfig = {
  apiKey: "AIzaSyBoZIZD4d37gppgikpFSr-OiXrsUVxLiYg",
  authDomain: "vetvita-admin.firebaseapp.com",
  projectId: "vetvita-admin",
  storageBucket: "vetvita-admin.firebasestorage.app",
  messagingSenderId: "741459784440",
  appId: "1:741459784440:web:8da7d1f026f71fd2d5410d"
};

// Inicializa Firebase e Firestore
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }

    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});


const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});


const contactForm = document.getElementById("contact-form");
const btnLimparContato = document.getElementById("btn-limpar-contato");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Mensagem enviada!");
    contactForm.reset();
  });
}

if (btnLimparContato) {
  btnLimparContato.addEventListener("click", () => {
    contactForm.reset();
  });
}

const adminForm = document.getElementById("admin-form");
const btnLimparAdmin = document.getElementById("btn-limpar-admin");
const btnEntrarAdmin = document.getElementById("btn-entrar-admin");

if (btnLimparAdmin && adminForm) {
  btnLimparAdmin.addEventListener("click", () => {
    adminForm.reset();
  });
}

if (btnEntrarAdmin && adminForm) {
  btnEntrarAdmin.addEventListener("click", async () => {
    const email = document.getElementById("admin-email").value.trim();
    const senha = document.getElementById("admin-senha").value.trim();

    if (!email || !senha) {
      alert("Preencha email e senha para continuar.");
      return;
    }

    try {
      // Documento: /veterinarios/{email}
      const vetRef = doc(db, 'veterinarios', email);
      const vetSnap = await getDoc(vetRef);

      if (!vetSnap.exists()) {
        alert("Email ou senha incorretos.");
        return;
      }

      const dadosVet = vetSnap.data();

      if (dadosVet.senha !== senha) {
        alert("Email ou senha incorretos.");
        return;
      }

            localStorage.setItem('vetEmail', email);
localStorage.setItem('vetNome', dadosVet.nome);
      // Se chegou aqui, login OK
      alert(`Bem-vindo, ${dadosVet.nome}!`);


      // Redireciona para a página de painel (placeholder)
      window.location.href = 'painel-vet.html';

    } catch (error) {
      console.error(error);
      alert("Ocorreu um erro ao verificar o login. Tente novamente.");
    }
  });
}


// Registro do Service Worker (PWA)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .catch((err) => console.error('SW registration failed:', err));
  });
}

