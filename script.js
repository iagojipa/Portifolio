const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Ano automático no rodapé (todas as páginas)
const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

// Alternar tema claro/escuro (todas as páginas)
const toggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  if (toggle) {
    toggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
    toggle.textContent = theme === "light" ? "Tema escuro" : "Tema claro";
  }
}

let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem("theme") || "dark";
} catch (error) {
  savedTheme = "dark";
}
applyTheme(savedTheme);

if (toggle) {
  toggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch (error) {
      // sem armazenamento disponível: o tema vale só nesta visita
    }
  });
}

// Elementos que aparecem suavemente ao rolar a página
if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll("main h2, .card, .tags, .intro").forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = (i % 3) * 90 + "ms";
    observer.observe(el);
  });
}

// Terminal da página inicial
const terminal = document.getElementById("terminal-text");

if (terminal) {
  const lines = [
    { cmd: "whoami", out: "Iago Xavier de Medeiros" },
    { cmd: "cat curso.txt", out: "Ciência da Computação, 1º período" },
    { cmd: "cat interesses.txt", out: "cibersegurança | dados" },
    { cmd: "cat paixoes.txt", out: "futebol | fórmula 1 | viagens" },
    { cmd: "cat idiomas.txt", out: "português, inglês (fluente), espanhol (intermediário)" }
  ];

  let text = "";

  const render = (extra) => {
    terminal.innerHTML = text + (extra || "") + '<span class="cursor"></span>';
  };

  async function run() {
    for (const line of lines) {
      const prefix = '<span class="prompt">$</span> ';
      if (reduceMotion) {
        text += prefix + line.cmd + "\n" + line.out + "\n\n";
        render();
        continue;
      }
      let typed = "";
      for (const char of line.cmd) {
        typed += char;
        render(prefix + typed);
        await sleep(55);
      }
      text += prefix + line.cmd + "\n";
      render();
      await sleep(250);
      text += line.out + "\n\n";
      render();
      await sleep(400);
    }
  }

  run();
}

// Frase que alterna os focos (página inicial)
const rolesText = document.getElementById("roles-text");

if (rolesText && !reduceMotion) {
  const roles = ["cibersegurança", "análise de dados", "tecnologia na Fórmula 1", "novos idiomas"];

  async function cycleRoles() {
    let index = 0;
    while (true) {
      const word = roles[index % roles.length];
      for (let i = word.length; i >= 0; i--) {
        rolesText.textContent = word.slice(0, i);
        await sleep(45);
      }
      index++;
      const next = roles[index % roles.length];
      for (let i = 1; i <= next.length; i++) {
        rolesText.textContent = next.slice(0, i);
        await sleep(70);
      }
      await sleep(1800);
    }
  }

  setTimeout(cycleRoles, 4000);
}
