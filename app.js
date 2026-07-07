const signals = {
  mayo: {
    title: "Mayo Clinic: AI as clinical translation infrastructure",
    body:
      "Mayo Clinic Platform points toward a model where AI development depends on real-world data, validation, and clinical deployment pathways. Mayo-affiliated SDM research also shows that AI can help measure the quality of patient-doctor conversations.",
    lesson:
      "Lesson for pharma: AI SDM needs the clinical encounter. It should be built around real decisions, real workflows, and measurable communication quality.",
    source: "https://arxiv.org/abs/2504.16090",
  },
  nhs: {
    title: "NHS England: decision tools embedded into care pathways",
    body:
      "NHS England maintains decision support tools across cardiovascular care, long-term conditions, ophthalmology, orthopaedics, surgery, and women's health. The tools are designed for use before, during, or between consultations.",
    lesson:
      "Lesson for pharma: SDM is not a patient brochure. It is a pathway asset that works only when clinicians and patients can actually use it in care.",
    source: "https://www.england.nhs.uk/personalisedcare/shared-decision-making/decision-support-tools/",
  },
  cleveland: {
    title: "Cleveland Clinic: AI is changing the clinical conversation",
    body:
      "Ambient AI documentation shows how quickly AI can enter routine practice when it solves workflow pressure and gives clinicians more time for face-to-face interaction.",
    lesson:
      "Lesson for pharma: AI SDM should connect to the documentation and patient-summary layer, not sit outside the clinical workflow.",
    source: "https://www.businessinsider.com/cleveland-clinic-ambient-ai-scribe-reducing-doctor-workload-2026-06",
  },
  fda: {
    title: "FDA guidance: clinical decision support must be reviewable",
    body:
      "FDA guidance on clinical decision support software emphasizes transparency and the ability for healthcare professionals to independently review the basis of recommendations.",
    lesson:
      "Lesson for pharma: AI SDM must be evidence-traceable, balanced, and clinician-reviewable. It cannot be an opaque recommendation engine.",
    source: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/clinical-decision-support-software",
  },
};

const detail = document.querySelector("#signalDetail");
const tabs = document.querySelectorAll(".signal-tab");

function renderSignal(key) {
  const signal = signals[key];
  detail.innerHTML = `
    <h3>${signal.title}</h3>
    <p>${signal.body}</p>
    <p><strong>${signal.lesson}</strong></p>
    <a href="${signal.source}" target="_blank" rel="noreferrer">View source</a>
  `;

  tabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.signal === key);
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => renderSignal(tab.dataset.signal));
});

renderSignal("mayo");
