# AI-Supported Shared Decision Making in Taiwan Healthcare

Created: 2026-07-06  
Status: Concept brief and implementation blueprint  
Purpose: Explain the benefits of AI-supported Shared Decision Making (AI SDM) and how it could change healthcare practice in Taiwan.

## Project Goal

This subproject is designed for international colleagues who need a clear, practical overview of how AI can support Shared Decision Making (SDM) in Taiwan's healthcare system.

AI SDM should not replace clinicians or turn medical decisions over to an algorithm. Its role is to help patients, families, and care teams understand options, compare trade-offs, document preferences, and make decisions that fit both clinical evidence and real-life context.

## Why This Matters in Taiwan

Taiwan has a highly accessible healthcare system, strong specialist care, and broad National Health Insurance coverage. At the same time, several everyday constraints make SDM difficult to deliver consistently:

- Outpatient visits are often short, especially in busy hospital settings.
- Patients may hesitate to ask questions because of respect for medical authority.
- Families often participate in medical decisions, but the patient's own values may not always be clearly elicited.
- Patients may search online after the visit and become confused by information that is not tailored to their condition.
- Treatment choices are shaped not only by clinical evidence, but also by NHI coverage, referral pathways, caregiving capacity, work constraints, and local resources.

AI SDM can help connect these pieces before, during, and after the clinical encounter.

## Document Map

1. `docs/01-benefits-of-ai-sdm.md`  
   Benefits for patients, clinicians, hospitals, the National Health Insurance system, and public health.

2. `docs/02-taiwan-healthcare-practice-blueprint.md`  
   How AI SDM could change pre-visit preparation, in-visit discussion, post-visit follow-up, and cross-level care coordination in Taiwan.

3. `docs/03-use-cases-and-sample-scripts.md`  
   Example use cases in oncology, chronic disease, surgery, screening, palliative care, and long-term care.

4. `docs/04-implementation-roadmap-and-metrics.md`  
   A practical rollout plan, governance principles, risk controls, and evaluation metrics.

5. `docs/05-internal-pharma-narrative.md`  
   A narrative for internal pharma colleagues explaining why AI SDM should be developed with clinical partners.

6. `docs/06-publication-introduction.md`  
   A publication-style introduction that can be used for a white paper, internal article, briefing deck, or concept note.

7. `data/source_notes.json`  
   Placeholder source log for future policy references, research papers, clinical guidelines, and Taiwan-specific implementation cases.

8. `web/`  
   A static web version of the publication brief for quick review and internal sharing.

## One-Sentence Summary

AI SDM can move Taiwan healthcare from "the clinician explains within a short visit and the patient tries to remember" toward "patients prepare before the visit, clinicians focus the discussion, and decisions are documented and followed over time."

## How to Use This Subproject

- For a briefing deck: start with `01-benefits-of-ai-sdm.md` and `02-taiwan-healthcare-practice-blueprint.md`.
- For a pilot proposal: use `04-implementation-roadmap-and-metrics.md`.
- For workshop or stakeholder discussion: adapt scenarios from `03-use-cases-and-sample-scripts.md`.
- For internal pharma alignment: use `05-internal-pharma-narrative.md`.
- For a publication or white paper opening: use `06-publication-introduction.md`.
- To review the web version: open `web/index.html` in a browser.

## Design Principles

- SDM comes first; AI is only an enabling layer.
- All clinical advice must remain reviewable by qualified healthcare professionals.
- Patient values should be elicited, not reduced to a simplistic score.
- AI should not make irreversible medical decisions autonomously.
- High-risk conditions, vulnerable groups, language differences, disability, and digital access barriers require explicit safeguards.
