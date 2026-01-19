document.addEventListener("DOMContentLoaded", () => {
  fetch("content.json")
    .then((response) => response.json())
    .then((data) => {
      renderPage(data);
    })
    .catch((error) => console.error("Erro ao carregar JSON:", error));
});

function renderPage(data) {
  // 1. Meta e Hero
  document.title = data.meta.title;
  document.getElementById("hero-headline").innerText = data.hero.headline;
  document.getElementById("hero-subhead").innerText = data.hero.subheadline;

  const heroCta = document.getElementById("hero-cta");
  heroCta.innerText = data.hero.ctaText;
  heroCta.href = data.hero.ctaLink;

  const heroImg = document.getElementById("hero-img");
  if (data.hero.image) {
    heroImg.src = data.hero.image;
    heroImg.classList.remove("hidden");
  }

  // 2. Passos (Como Funciona)
  const stepsContainer = document.getElementById("steps-container");
  data.steps.forEach((step) => {
    const stepHTML = `
            <div class="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300">
                <div class="text-4xl font-extrabold text-blue-600 mb-4">${step.step}</div>
                <h3 class="text-xl font-semibold mb-3">${step.title}</h3>
                <p class="text-gray-500">${step.desc}</p>
            </div>
        `;
    stepsContainer.innerHTML += stepHTML;
  });

  // 3. Features
  const featuresContainer = document.getElementById("features-container");
  data.features.forEach((feature) => {
    const featureHTML = `
            <div class="flex items-start space-x-4">
                <div class="text-blue-600 flex-shrink-0">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <div>
                    <h4 class="text-lg font-semibold mb-1">${feature.title}</h4>
                    <p class="text-gray-500">${feature.desc}</p>
                </div>
            </div>
        `;
    featuresContainer.innerHTML += featureHTML;
  });

  // 4. Planos e Preços
  const pricingContainer = document.getElementById("pricing-container");
  data.pricing.forEach((plan) => {
    // Lógica para destacar o card se for "highlight: true"
    const scaleClass = plan.highlight
      ? "transform scale-105 border-blue-600 shadow-2xl"
      : "border-gray-400 shadow-xl";
    const btnColor = plan.highlight
      ? "bg-blue-600 hover:bg-blue-700"
      : "bg-gray-400 hover:bg-gray-500";
    const popularTag = plan.highlight
      ? '<p class="text-sm font-semibold text-blue-600 mb-2">Mais Popular</p>'
      : "";

    // Montar a lista de features do plano
    const featuresListHTML = plan.features
      .map((f) => {
        if (f.included) {
          return `
            <li class="flex items-center gap-2 text-gray-600">
                <img src="/assets/check.svg" />
                <span>${f.text}</span>
            </li>`;
        } else {
          return `
            <li class="flex items-center gap-2 text-gray-400">
                <img src="/assets/x.svg" />
                <span>${f.text}</span>
            </li>`;
        }
      })
      .join("");

    const planHTML = `
            <div class="bg-white p-8 rounded-xl border-t-4 ${scaleClass} flex flex-col">
                ${popularTag}
                <h3 class="text-2xl font-bold mb-4 text-gray-700">${plan.name}</h3>
                <p class="text-4xl font-extrabold text-blue-600 mb-2">${plan.price}</p>
                <p class="text-gray-500 mb-6">${plan.desc}</p>
                <ul class="text-left space-y-3 mb-8 flex-grow">
                    ${featuresListHTML}
                </ul>
                <a href="#" class="block ${btnColor} text-white font-bold py-3 rounded-lg transition duration-300 text-center">
                    ${plan.btnText}
                </a>
            </div>
        `;
    pricingContainer.innerHTML += planHTML;
  });

  if (data.socialProof) {
    document.getElementById("sp-title").innerText = data.socialProof.title;

    // Renderizar Logos das Empresas
    document.getElementById("sp-companies-title").innerText =
      data.socialProof.companiesTitle;
    const companiesContainer = document.getElementById(
      "sp-companies-container",
    );
    data.socialProof.companies.forEach((logoUrl) => {
      // Cria a imagem com classes do Tailwind para responsividade
      companiesContainer.innerHTML += `
                <img src="${logoUrl}" alt="Partner Logo" class="h-10 md:h-12 w-auto object-contain filter hover:brightness-75 transition" />
            `;
    });

    // Renderizar Selos de Segurança
    document.getElementById("sp-security-title").innerText =
      data.socialProof.securityTitle;
    const badgesContainer = document.getElementById("sp-badges-container");
    data.socialProof.securityBadges.forEach((badge) => {
      badgesContainer.innerHTML += `
                <div class="flex items-center gap-3 px-6 py-3 rounded-full ${badge.color} font-semibold text-sm shadow-sm">
                    <span class="text-xl">${badge.icon}</span>
                    <span>${badge.text}</span>
                </div>
            `;
    });
  }

  // 5. FAQ
  const faqContainer = document.getElementById("faq-container");
  data.faq.forEach((item) => {
    const faqHTML = `
            <div class="bg-gray-700 p-4 rounded-lg shadow-md">
                <details>
                    <summary class="font-semibold cursor-pointer flex justify-between items-center text-white">
                        ${item.question}
                        <span class="ml-2">+</span>
                    </summary>
                    <p class="mt-2 text-gray-300 border-t border-gray-600 pt-2">
                        ${item.answer}
                    </p>
                </details>
            </div>
        `;
    faqContainer.innerHTML += faqHTML;
  });

  // 6. Footer
  document.getElementById("footer-copy").innerText = data.footer.copy;
}
