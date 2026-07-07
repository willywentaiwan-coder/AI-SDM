# Implementation Roadmap and Evaluation Metrics

## Implementation Principle

AI SDM should not begin with "buying an AI system." It should begin with a clearly defined clinical decision point. The first pilot should focus on a setting where SDM is clinically meaningful, measurable, and safe to test.

## Phase 1: Select Pilot Scenarios

Prioritize scenarios that meet these criteria:

- There are multiple medically reasonable options.
- Patient values can change the best choice.
- The clinical team is willing to redesign workflow.
- Basic patient education or decision aid materials already exist.
- Outcomes can be measured through patient understanding, decision quality, and workflow impact.

Recommended Taiwan pilot scenarios:

- Diabetes or chronic kidney disease treatment decisions.
- Oncology treatment planning.
- Surgery versus conservative treatment.
- Palliative care and advance care planning.
- Discharge planning and long-term care transition.

## Phase 2: Design the Workflow

### Before the visit

- Patient receives an AI SDM link or uses a hospital-provided tablet.
- System provides plain-language education and a preference questionnaire.
- AI generates a question list and value summary.

### During the visit

- Care team reviews the AI-generated summary.
- Clinician confirms whether the patient's understanding is accurate.
- Options, risks, alternatives, and patient preferences are discussed.
- A shared decision is made.

### After the visit

- System generates a shared decision summary.
- Patient can review the summary at home.
- Follow-up reminders are sent when appropriate.
- If the condition or preference changes, SDM can be restarted.

## Phase 3: Establish Governance

AI SDM requires explicit governance so that convenience does not undermine patient rights or safety.

Required governance elements:

- Clinical content is reviewed by qualified experts.
- AI outputs clearly state uncertainty and limitations.
- High-risk recommendations are never executed automatically.
- Clinicians can edit, reject, or supplement AI-generated content.
- Patient data use complies with privacy and cybersecurity requirements.
- The system monitors whether different age groups, languages, education levels, disabilities, and digital access levels are affected unequally.

## Phase 4: Scale and Integrate

After a pilot proves feasible, integration can expand into:

- Electronic medical records.
- Registration and waiting-room systems.
- Case management platforms.
- Telemedicine.
- Home care and long-term care services.
- Patient portals or national health record access tools.

## Evaluation Metrics

### Patient-level metrics

- Can the patient name the available options?
- Does the patient understand major benefits and risks?
- Does the patient feel their values were included?
- Decisional regret.
- Treatment adherence and follow-up attendance.
- Use of the post-visit decision summary.

### Care-team metrics

- Is consultation time more focused?
- Do clinicians report improved communication quality?
- Is SDM documentation more complete?
- How often do AI summaries require correction?
- Does workload decrease, remain stable, or increase?

### Hospital and system metrics

- SDM completion rate and quality.
- Follow-up rate for high-risk decisions.
- Percentage of interprofessional teams using the same decision summary.
- Referral and discharge continuity.
- Accessibility and fairness across patient groups.

## Risks and Mitigations

| Risk | Potential Problem | Mitigation |
| --- | --- | --- |
| Incorrect AI output | Patient misunderstands treatment choices | Clinical review, limitation labels, clinician confirmation |
| Over-automation | Patient assumes AI is the clinician | Clear messaging that AI is only a support tool |
| Digital divide | Older or disadvantaged patients cannot use it | Paper, audio, staff-guided, and low-literacy alternatives |
| Bias | Unequal recommendations for different groups | Stratified monitoring and human review |
| Added workload | Care teams must operate another system | Embed into existing workflow and avoid duplicate entry |
| Documentation theater | Produces good-looking records without real SDM | Measure understanding and value inclusion, not only form completion |

## Suggested 12-Month Pilot Timeline

| Month | Focus |
| --- | --- |
| 1-2 | Select clinical scenario and form a team with clinicians, patients, and administrators |
| 3-4 | Build content, questionnaires, summary templates, and risk rules |
| 5-6 | Conduct internal testing and refine language and workflow |
| 7-9 | Run a limited clinical pilot and collect outcome data |
| 10 | Analyze patient, care-team, and system-level findings |
| 11 | Improve workflow, equity safeguards, and cybersecurity checks |
| 12 | Decide whether to scale to other departments or sites |

## Success Definition

After one year, success should not mean more forms. It should mean fewer patients saying, "I do not really know why I chose this," fewer families feeling confused after the visit, and more clinical decisions that reflect both medical expertise and the patient's life context.
