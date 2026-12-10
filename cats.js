const cats = [
  {
    name: "Мурка",
    color: "серый",
    note: "Спит на тёплом пятне у батареи",
    coat: "gray",
  },
  {
    name: "Рыжик",
    color: "рыжий",
    note: "Охотится на курсор и иногда побеждает",
    coat: "ginger",
  },
  {
    name: "Снежок",
    color: "белый",
    note: "Смотрит в окно, будто там птицы",
    coat: "white",
  },
  {
    name: "Барсик",
    color: "рыжий",
    note: "Сидит в коробке и не собирается вылезать",
    coat: "barsik",
  },
];

const gallery = document.querySelector("#gallery");
const countEl = document.querySelector("#count");
const buttons = document.querySelectorAll("[data-filter]");

function paint(filter) {
  const list =
    filter === "рыжий"
      ? cats.filter((cat) => cat.color === "рыжий")
      : filter === "другие"
        ? cats.filter((cat) => cat.color !== "рыжий")
        : cats;

  gallery.innerHTML = list.map(renderCat).join("");
  countEl.textContent = String(cats.length);

  buttons.forEach((button) => {
    button.classList.toggle("is-on", button.dataset.filter === filter);
  });
}

function renderCat(cat) {
  return `
    <article class="spot">
      <h2>${cat.name}</h2>
      <p>${cat.note}</p>
      ${drawCat(cat)}
    </article>
  `;
}

function drawCat(cat) {
  const label = `${cat.name}, ${cat.color}`;
  if (cat.coat === "gray") return loaf(label);
  if (cat.coat === "white") return snow(label);
  if (cat.coat === "barsik") return barsik(label);
  return ginger(label);
}

function loaf(label) {
  return `
    <svg class="cat" viewBox="0 0 220 170" role="img" aria-label="${label}">
      <ellipse cx="118" cy="118" rx="78" ry="36" fill="#7d7872"/>
      <path d="M168 108c28 4 36 28 18 36" fill="none" stroke="#7d7872" stroke-width="16" stroke-linecap="round"/>
      <circle cx="78" cy="86" r="34" fill="#8e8882"/>
      <path d="M54 70l8-28 22 22z" fill="#6a655f"/>
      <path d="M86 66l10-30 24 24z" fill="#6a655f"/>
      <path d="M64 88c6 6 10 6 16 0" fill="none" stroke="#2a2420" stroke-width="3" stroke-linecap="round"/>
      <path d="M90 88c6 6 10 6 16 0" fill="none" stroke="#2a2420" stroke-width="3" stroke-linecap="round"/>
      <path d="M80 98l-5 6h10z" fill="#c73e2a"/>
      <ellipse cx="70" cy="146" rx="18" ry="10" fill="#6a655f"/>
      <ellipse cx="112" cy="148" rx="20" ry="10" fill="#6a655f"/>
    </svg>
  `;
}

function ginger(label) {
  return `
    <svg class="cat" viewBox="0 0 220 190" role="img" aria-label="${label}">
      <path d="M150 150c40-10 48-62 20-70" fill="none" stroke="#e07a32" stroke-width="16" stroke-linecap="round"/>
      <ellipse cx="108" cy="132" rx="58" ry="40" fill="#e07a32"/>
      <path d="M78 112c8 18 22 22 34 8M108 116c10 16 24 16 32 2" fill="none" stroke="#c4532a" stroke-width="6" stroke-linecap="round"/>
      <circle cx="86" cy="78" r="36" fill="#f09245"/>
      <path d="M60 62l10-32 24 24z" fill="#c4532a"/>
      <path d="M96 58l12-34 26 26z" fill="#c4532a"/>
      <ellipse cx="74" cy="80" rx="5" ry="8" fill="#2a2420"/>
      <ellipse cx="100" cy="80" rx="5" ry="8" fill="#2a2420"/>
      <path d="M86 92l-6 7h12z" fill="#c73e2a"/>
      <ellipse cx="78" cy="164" rx="16" ry="10" fill="#e07a32"/>
      <ellipse cx="124" cy="164" rx="16" ry="10" fill="#e07a32"/>
    </svg>
  `;
}

function snow(label) {
  return `
    <svg class="cat" viewBox="0 0 220 190" role="img" aria-label="${label}">
      <path d="M40 120c-20 24-6 52 20 48" fill="none" stroke="#f4f0ea" stroke-width="16" stroke-linecap="round"/>
      <ellipse cx="112" cy="128" rx="52" ry="44" fill="#f7f4ef"/>
      <circle cx="112" cy="74" r="38" fill="#fffdfb"/>
      <path d="M84 56l8-30 26 24z" fill="#f3b7c4"/>
      <path d="M118 52l14-32 28 26z" fill="#f3b7c4"/>
      <path d="M86 58l10-20 16 16z" fill="#f7f4ef"/>
      <path d="M124 54l12-20 16 16z" fill="#f7f4ef"/>
      <ellipse cx="98" cy="78" rx="5" ry="8" fill="#3d6d86"/>
      <ellipse cx="128" cy="78" rx="5" ry="8" fill="#3d6d86"/>
      <path d="M112 90l-5 6h10z" fill="#e7a0b0"/>
      <ellipse cx="86" cy="164" rx="16" ry="10" fill="#f7f4ef"/>
      <ellipse cx="138" cy="164" rx="16" ry="10" fill="#f7f4ef"/>
    </svg>
  `;
}

function barsik(label) {
  return `
    <svg class="cat" viewBox="0 0 220 190" role="img" aria-label="${label}">
      <path d="M46 168h128l-10-46H58z" fill="#c4a574"/>
      <path d="M58 122h104l8-16H50z" fill="#ad8b55"/>
      <path d="M156 150c34-6 40-48 16-58" fill="none" stroke="#e07a32" stroke-width="14" stroke-linecap="round"/>
      <ellipse cx="110" cy="118" rx="48" ry="28" fill="#e07a32"/>
      <circle cx="92" cy="74" r="34" fill="#f09245"/>
      <path d="M66 60l12-28 22 20z" fill="#c4532a"/>
      <path d="M102 52l6-16 22 18z" fill="#c4532a"/>
      <ellipse cx="80" cy="76" rx="5" ry="8" fill="#2a2420"/>
      <ellipse cx="106" cy="76" rx="5" ry="8" fill="#2a2420"/>
      <path d="M92 88l-6 7h12z" fill="#c73e2a"/>
    </svg>
  `;
}

buttons.forEach((button) => {
  button.addEventListener("click", () => paint(button.dataset.filter));
});

const initial = new URLSearchParams(location.search).get("filter") || "all";
paint(initial === "рыжий" || initial === "другие" ? initial : "all");
