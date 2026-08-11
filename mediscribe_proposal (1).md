+-----------------------------------------------------------------------+
| **MediScribe India**                                                  |
|                                                                       |
| *AI-Powered Multilingual Clinical Documentation for Indian Hospitals* |
|                                                                       |
| Detailed Research & Startup Proposal                                  |
+=======================================================================+
+-----------------------------------------------------------------------+

+-----------------------+-----------------------+-----------------------+
| Prepared by           | Faculty Advisor       | Institution           |
|                       |                       |                       |
| **Shubham Singh**     | **Dr. Roshan David    | **MIT Manipal ·       |
|                       | Jathanna**            | MAHE**                |
| 230911464 · IT Dept.  |                       |                       |
|                       | Asst. Prof., School   | March 2026            |
|                       | of CE                 |                       |
+=======================+=======================+=======================+
+-----------------------+-----------------------+-----------------------+

**1. Executive Summary**

MediScribe India is an AI-powered ambient clinical documentation system
built specifically for the Indian healthcare environment. It records
doctor-patient consultations, transcribes multilingual code-switched
speech, and generates structured clinical notes in English, all in real
time. The doctor reviews the draft, edits if needed, and adds the
diagnosis. Notes are saved in seconds rather than minutes.

India has over 1.3 million registered doctors conducting hundreds of
millions of consultations annually. Every consultation produces
documentation that must be written manually,consuming 10 to 15 minutes
per patient. At 50 patients a day, this represents over 8 hours of
documentation time lost weekly per doctor. No existing AI scribe
solution handles India\'s multilingual, code-switched clinical
environment.

MediScribe India\'s core research contribution is a federated learning
architecture for privacy-preserving multilingual clinical NLP, enabling
model improvement across hospital networks without centralising patient
data. This is both a publishable research problem and the foundation of
a defensible commercial product.

+-----------------------------------------------------------------------+
| **Key Metrics at a Glance**                                           |
|                                                                       |
| Target market: 1.3 million registered doctors in India · 49 Manipal   |
| hospitals · 6,000+ doctors                                            |
|                                                                       |
| Problem: 10--15 minutes of manual documentation per consultation · No |
| multilingual AI solution exists                                       |
|                                                                       |
| Solution: Ambient AI scribe · Multilingual NLP · Human-in-the-loop    |
| review · Federated learning                                           |
+=======================================================================+
+-----------------------------------------------------------------------+

**2. Problem Statement & Market Research**

**2.1 The Documentation Burden**

Clinical documentation is one of the most time-consuming and cognitively
draining aspects of a doctor\'s day. In high-volume Indian OPDs, doctors
routinely see 50 to 100 patients daily. After each consultation, they
must write a structured note covering the patient\'s chief complaint,
history of presenting illness, examination findings, investigations
ordered, and management plan.

+----------------------------------+-----------------------------------+
| **The Human Cost**               | **The Institutional Cost**        |
|                                  |                                   |
| 8+ hours of documentation weekly | Slower patient throughput in OPDs |
| per doctor                       |                                   |
|                                  | Delayed discharge summaries       |
| Cognitive fatigue from           |                                   |
| repetitive writing               | Incomplete records creating       |
|                                  | medico-legal risk                 |
| Reduced face-to-face time with   |                                   |
| patients                         | Poor data quality for hospital    |
|                                  | analytics                         |
| Higher rates of physician        |                                   |
| burnout                          | Higher administrative staffing    |
|                                  | costs                             |
| Transcription errors from        |                                   |
| fatigue                          |                                   |
+==================================+===================================+
+----------------------------------+-----------------------------------+

**2.2 Why India Is Different**

Western AI scribe solutions (Abridge, DeepScribe, Freed, Suki) have
demonstrated strong results in US and UK healthcare settings. They
cannot be deployed in India as-is for a fundamental linguistic reason:
Indian clinical consultations do not happen in a single language.

Indian doctors code-switch constantly, mixing English medical
terminology with Hindi, Kannada, Tamil, Telugu, Bengali, and other
regional languages within a single sentence. A typical consultation in a
Manipal hospital might sound like:

+-----------------------------------------------------------------------+
| **Real Clinical Code-Switching Example**                              |
|                                                                       |
| Doctor: \"Patient ko dyspnea on exertion hai --- roughly 2 flights of |
| stairs tak. BP 140/90 tha, aur ECG mein minor ST changes hain.        |
| Cardiology referral karte hain.\"                                     |
|                                                                       |
| Required output: Chief Complaint: Dyspnoea on exertion (2 flights).   |
| Examination: BP 140/90 mmHg, ECG --- minor ST segment changes. Plan:  |
| Cardiology referral.                                                  |
|                                                                       |
| No existing product can perform this transformation reliably across   |
| Indian language pairs.                                                |
+=======================================================================+
+-----------------------------------------------------------------------+

**2.3 Market Size**

  -----------------------------------------------------------------------
  **Segment**             **Size**                **Opportunity**
  ----------------------- ----------------------- -----------------------
  Registered doctors in   1.3 million             Total addressable
  India                                           market

  Doctors in urban        \~400,000               Serviceable addressable
  hospitals                                       market

  Corporate hospital      \~80,000                Initial target segment
  doctors                                         

  Manipal Hospital        6,000+                  Beachhead market
  network                                         

  KMC / Kasturba network  \~1,000                 Immediate pilot target
  -----------------------------------------------------------------------

**3. Proposed Solution**

**3.1 Product Overview**

MediScribe India is an ambient AI clinical scribe. A small device or
phone placed in the consultation room passively records the
doctor-patient conversation. The system transcribes the multilingual
audio, identifies who said what, extracts clinical entities, and
generates a structured draft note, all before the patient has left the
room.

The doctor\'s role is review and approval, not transcription. They scan
the draft in 30 seconds, make any edits, enter the diagnosis, and
confirm. The note is then saved to the hospital\'s information system.

**3.2 Consultation Workflow**

+-----------+-----------+-----------+-----------+-----------+-----------+
| **1.      | **2.      | **3.      | **4.      | **5.      | **6.      |
| Record**  | Tra       | Extract** | Draft**   | Review**  | Save**    |
|           | nscribe** |           |           |           |           |
| Con       |           | Medical   | S         | Doctor    | Note      |
| sultation | Mul       | entities, | tructured | scans,    | approved  |
| recorded  | tilingual | speaker   | SOAP note | edits in  | and       |
| passively | audio →   | roles,    | generated | 30        | stored in |
| on device | mixed     | timeline  | in        | seconds   | HIS       |
|           | -language |           | English   |           |           |
|           | text      |           |           |           |           |
+===========+===========+===========+===========+===========+===========+
+-----------+-----------+-----------+-----------+-----------+-----------+

**3.3 Human-in-the-Loop Design**

MediScribe India is not a replacement for clinical judgment,it is a
documentation assistant. The human-in-the-loop model is not a
compromise; it is the correct design for this problem for four reasons:

-   The accuracy bar drops significantly,the AI needs to be good enough
    to edit, not perfect. A doctor fixing 2 lines is far faster than
    writing 20 lines from scratch.

-   Trust is easier to build, doctors are not threatened by a tool that
    assists them. They resist tools that attempt to replace their
    judgment.

-   Liability remains with the doctor,the doctor reviews and approves
    every note before it is saved. This is both legally correct and
    clinically appropriate.

-   Correction data drives improvement,every edit a doctor makes is a
    training signal. The system becomes more accurate the more it is
    used, creating a compounding moat.

**4. Technical Architecture**

**4.1 System Overview**

The MediScribe India architecture is designed around three core
principles: privacy-first (patient audio never leaves the hospital),
real-time performance (draft note ready before patient exits), and
federated learning (model improves across hospitals without centralising
data).

**4.2 Four-Layer Architecture**

+-----------------+-----------------+-----------------+-----------------+
| **Layer 1:      | **Layer 2:      | **Layer 3:      | **Layer 4:      |
| Capture**       | Transcribe**    | Understand**    | Learn**         |
|                 |                 |                 |                 |
| • Lapel / array | •               | • Medical NER   | • Doctor        |
| mic             | WhisperLarge-v3 |                 | correction      |
|                 |                 | • Negation      | capture         |
| • Mobile app    | • IndicWhisper  | handling        |                 |
| (Android/iOS)   | fine-tune       |                 | • Local model   |
|                 |                 | • Temporal      | fine-tune       |
| • Edge VAD      | • Speaker       | reasoning       |                 |
| filter          | diarization     |                 | • Federated     |
|                 |                 | • SOAP          | aggregation     |
| • Noise         | • Code-switch   | structuring     |                 |
| suppression     | detection       |                 | • HIS           |
|                 |                 | • ICD-10        | integration     |
| • Speaker       | • Language pair | suggestion      |                 |
| detection init  | ID              |                 | • Audit trail   |
+=================+=================+=================+=================+
+-----------------+-----------------+-----------------+-----------------+

**4.3 Federated Learning Architecture**

The federated learning component is the core research contribution and
the primary privacy mechanism. Patient audio and text never leave the
hospital\'s local infrastructure. Only anonymised model weight updates
are transmitted to the central aggregation server.

+-----------------------------------------------------------------------+
| **Federated Learning Flow**                                           |
|                                                                       |
| Step 1: Each hospital\'s device transcribes and generates notes       |
| locally                                                               |
|                                                                       |
| Step 2: Doctor corrections are captured as local training signals     |
|                                                                       |
| Step 3: Local model updates are computed on-device --- raw data never |
| transmitted                                                           |
|                                                                       |
| Step 4: Weight updates (not data) are sent to central aggregation     |
| server                                                                |
|                                                                       |
| Step 5: Global model is updated via federated averaging (FedAvg)      |
|                                                                       |
| Step 6: Improved global model is distributed back to all hospital     |
| nodes                                                                 |
|                                                                       |
| Result: Every hospital\'s corrections improve the model for all       |
| hospitals, without sharing patient data                               |
+=======================================================================+
+-----------------------------------------------------------------------+

**4.4 Technology Stack**

  -----------------------------------------------------------------------
  **Component**           **Technology**          **Justification**
  ----------------------- ----------------------- -----------------------
  Speech capture          WebRTC + custom Android Low latency, works on
                          SDK                     existing hardware

  Multilingual ASR        Whisper Large-v3 +      Best available
                          IndicWhisper            multilingual model for
                                                  Indian languages

  Speaker diarization     Pyannote Audio          State-of-the-art open
                                                  source diarization

  Medical NER             Custom fine-tuned       Domain-specific entity
                          BioBERT + rules         extraction

  Note generation         LLaMA 3 / Claude API    SOAP structure
                          (fine-tuned)            generation from
                                                  clinical text

  Federated learning      TensorFlow Federated /  Proven FL frameworks
                          Flower                  for NLP

  Backend                 FastAPI + PostgreSQL    Fast, scalable,
                                                  well-documented

  Frontend / Review UI    React Native (mobile    Single codebase for iOS
                          first)                  and Android

  HIS Integration         HL7 FHIR REST API       Standard healthcare
                                                  interoperability
                                                  protocol

  Data residency          On-premise / AWS India  DPDP Act compliance
                          region                  
  -----------------------------------------------------------------------

**4.5 Hardware Requirements**

MediScribe India is deliberately designed to minimise hardware
requirements. The goal is deployment on existing clinic infrastructure
with minimal capital expenditure.

**5. Research Methodology & Big Data Framework**

**5.1 Research Problem Statement**

This project addresses three interconnected research problems, each of
which represents a gap in the existing literature:

-   Multilingual clinical NLP for code-switched Indian speech --- no
    labelled dataset or benchmark exists for Hindi-English,
    Kannada-English, or Tamil-English clinical conversations.

-   Medical entity recognition under negation and temporal ambiguity in
    code-switched text --- existing NER models trained on English
    clinical text fail on Indian clinical speech.

-   Federated learning for privacy-preserving clinical NLP across
    heterogeneous hospital networks --- no prior work exists for this
    specific combination in the Indian context.

**5.2 Big Data Pipeline Architecture**

  ------------------------------------------------------------------------
  **Pipeline        **Technology**    **Scale**          **Research
  Stage**                                                Contribution**
  ----------------- ----------------- ------------------ -----------------
  Audio ingestion   Apache Kafka      100s simultaneous  Real-time
                    streams           consultations      clinical stream
                                                         processing

  Distributed       Apache Spark +    Millions of        Multilingual ASR
  transcription     Whisper cluster   utterances/month   at healthcare
                                                         scale

  Entity extraction Spark NLP +       Terabytes of       Indian medical
                    custom models     clinical text      NER benchmark

  Dataset           Delta Lake / DVC  Growing corpus     First
  versioning                          over time          multilingual
                                                         Indian clinical
                                                         corpus

  Federated         Flower FL         49 hospital nodes  Novel FL topology
  aggregation       framework                            for clinical NLP

  Analytics layer   Apache Superset + Hospital-wide      Clinical
                    custom            patterns           documentation
                                                         analytics
  ------------------------------------------------------------------------

**5.3 Novel Dataset Contribution**

A critical research output of this project is the creation of the first
labelled multilingual Indian clinical conversation dataset. This dataset
does not currently exist in the public domain. Its creation --- through
consented recordings at Manipal and KMC hospitals --- would itself
constitute a significant research contribution, enabling future work by
the broader NLP and clinical informatics community.

**5.4 Evaluation Framework**

Model performance will be evaluated across three dimensions:

-   Transcription accuracy: Word Error Rate (WER) per language pair.
    Target: WER \< 15% for Hindi-English, \< 20% for Kannada-English and
    Tamil-English on medical vocabulary.

-   Note generation quality: Doctor correction rate as primary metric
    (corrections per consultation). Secondary: BLEU score against
    gold-standard notes written by senior physicians.

-   Federated learning convergence: Model accuracy improvement rate per
    federated round vs. centralised baseline. Privacy budget analysis
    using differential privacy metrics.

**5.5 Ethics & Compliance Framework**

  -----------------------------------------------------------------------
  **Requirement**         **Approach**            **Status**
  ----------------------- ----------------------- -----------------------
  Patient informed        Written consent +       To be obtained via IEC
  consent                 verbal confirmation at  
                          consultation start      

  Audio data deletion     Raw audio deleted       Engineered into
                          immediately after note  pipeline
                          generation              

  DPDP Act 2023           Data minimisation,      Architecture designed
  compliance              purpose limitation,     for compliance
                          right to erasure        

  IEC approval            Application via         To be filed
                          Kasturba Medical        
                          College IEC (precedent  
                          exists)                 

  Data residency          All data stored         Infrastructure decision
                          on-premise or AWS       made
                          Mumbai region           

  Audit trail             Immutable log of all    Built into review
                          doctor edits and        system
                          approvals               
  -----------------------------------------------------------------------

**6. Competitive Landscape**

**6.1 Global Players**

The ambient AI scribe market is well-established globally. Abridge,
DeepScribe, Freed, Suki, and Nabla collectively serve tens of thousands
of clinicians across the US and UK. These products are English-only,
US-workflow-oriented, and have no meaningful India presence. They are
not direct competitors in the Indian market.

**6.2 Indian Competitor: Eka Care EkaScribe**

Eka Care is the most significant Indian competitor. They have launched
EkaScribe --- India\'s first AI medical scribe --- built on their
proprietary Parrotlet LLM. They have onboarded over 200 doctors, have
NVIDIA and AWS backing, and are targeting \$30 million in revenue by
2028. They handle basic Hindi-English code-switching and are building
offline capability.

EkaScribe is a serious, well-funded competitor building a generic
product for the Indian market. A direct head-to-head competition is not
the correct strategy.

**6.3 Competitive Positioning**

  --------------------------------------------------------------------------
  **Dimension**        **Global Tools**  **Eka Care**      **MediScribe
                                                           India**
  -------------------- ----------------- ----------------- -----------------
  English only         Yes               Partial           No --- deep
                                                           multilingual

  India-specific       No                Yes               Yes

  Hospital-exclusive   No                No                Yes --- Manipal
  build                                                    only

  Federated /          No                Partial           Yes --- from day
  on-premise                                               one

  Specialty-specific   US specialties    Generic India     Manipal
  templates                                                specialties

  Switching cost       Low               Medium            Very high ---
                                                           embedded

  Corpus of Indian     None              Early stage       Building from
  clinical data                                            Manipal network
  --------------------------------------------------------------------------

**6.4 Why This Positioning Is Defensible**

-   Eka Care is optimising for scale across 65,000+ doctors. They cannot
    afford to go deep with any single hospital chain. Depth is our moat.

-   Once Manipal\'s documentation workflows, specialty templates, doctor
    correction data, and HIS integrations are built into MediScribe
    India --- the switching cost becomes prohibitive. This is standard
    enterprise software dynamics.

-   The correction dataset accumulated from Manipal doctors is
    proprietary. After 12 months of deployment, we will have training
    data that no competitor can replicate without the same hospital
    relationships.

**7. Go-To-Market Strategy**

**7.1 The Beachhead --- Manipal Network**

Most startups spend 12--18 months trying to get their first enterprise
hospital client. Cold outreach, procurement processes, ethics committee
approvals, IT security reviews --- each of these is a multi-month
obstacle. MediScribe India bypasses most of this through the MIT Manipal
institutional relationship.

The go-to-market strategy is therefore not \"acquire doctors\" --- it is
\"go deep with one network first, then use that as leverage to expand.\"

**7.2 Phased Rollout**

  ----------------------------------------------------------------------------
  **Phase**         **Timeline**      **Goal**           **Key Activity**
  ----------------- ----------------- ------------------ ---------------------
  Phase 0: Validate Months 1--2       Find the real pain Interview 10
                                      point              Manipal/KMC doctors.
                                                         Don\'t build yet.

  Phase 1:          Months 2--4       Working demo       Whisper + GPT + basic
  Prototype                                              review UI. Not
                                                         production ready.

  Phase 2: Pilot    Months 4--6       20 doctors using   Free deployment at
                                      it daily           KMC / Kasturba.
                                                         Collect correction
                                                         data.

  Phase 3: Product  Months 6--9       Production-ready   Federated learning,
                                      v1                 HIS integration,
                                                         specialty templates.

  Phase 4: Monetise Months 9--12      First paying       Charge
                                      customers          ₹999--₹1,499/month.
                                                         Use case studies for
                                                         upsell.

  Phase 5:          Months 12--18     Manipal enterprise Present to Manipal
  Enterprise                          contract           CIO with data from
                                                         500 doctors.

  Phase 6: Expand   Months 18--30     Second hospital    Apollo / Fortis /
                                      chain              Narayana with Manipal
                                                         as reference.
  ----------------------------------------------------------------------------

**7.3 Distribution Channels**

-   Doctor WhatsApp groups: The primary communication channel for Indian
    doctors. A strong product demo shared in one group can reach
    thousands of doctors organically.

-   Medical conferences: APICON, API Karnataka, state medical
    association conferences are where Indian doctors adopt new tools.
    Cost-effective for demo and brand building.

-   Telemedicine platform partnerships: Practo, mfine, and Tata 1mg
    already have recorded consultations and are actively seeking
    documentation solutions. A B2B2C channel that bypasses individual
    doctor acquisition entirely.

-   MIT Manipal incubator: Institutional credibility, potential seed
    funding, and network access to the broader MAHE ecosystem.

**7.4 Why Now**

-   The DPDP Act 2023 creates a compliance framework that makes
    enterprise hospitals more willing to adopt regulated digital health
    tools.

-   LLMs and Whisper have only recently become capable enough to handle
    code-switched medical speech. The technology window is open now.

-   Eka Care\'s emergence validates the market. The question is no
    longer \"will Indian hospitals adopt AI scribes\" --- it is \"which
    product will they adopt.\"

-   Dr. Roshan\'s active research with KMC Mangalore creates an
    immediate, warm path to the first pilot hospital. This timing will
    not recur.

**What We Are Asking For**

+-----------------------------------------------------------------------+
| **Immediate Asks --- From Dr. Roshan**                                |
|                                                                       |
| 1\. Faculty advisor status to give the project institutional          |
| credibility with hospital contacts and the incubator                  |
|                                                                       |
| 2\. Introduction to 2--3 doctors at KMC Mangalore or Kasturba         |
| Hospital willing to participate in a pilot                            |
|                                                                       |
| 3\. Guidance on IEC ethics application building on the precedent from |
| the Kasturba registration study                                       |
|                                                                       |
| 4\. Input on framing this as a final year project or research         |
| publication alongside the startup track                               |
+=======================================================================+
+-----------------------------------------------------------------------+

+-----------------------------------------------------------------------+
| **Incubator Application --- MIT Manipal TBI**                         |
|                                                                       |
| 1\. Incubation support and workspace for prototype development        |
|                                                                       |
| 2\. Seed funding consideration (if available) for GPU compute costs   |
| during training                                                       |
|                                                                       |
| 3\. Legal support for IP structuring ensuring founder ownership of    |
| the product                                                           |
|                                                                       |
| 4\. Network access to Manipal Group healthcare administration through |
| TBI connections                                                       |
+=======================================================================+
+-----------------------------------------------------------------------+

+-----------------------------------------------------------------------+
| **The Opportunity in One Paragraph**                                  |
|                                                                       |
| India has 1.3 million doctors, no multilingual AI scribe, and a       |
| hospital network at MIT Manipal that almost no startup can access     |
| cold. The technology to build this has only recently become capable   |
| enough. The regulatory environment is defined. The competitor has     |
| validated the market exists. A CS student with full stack capability, |
| a faculty advisor with hospital relationships, and an institutional   |
| incubator creates a combination that is genuinely difficult to        |
| replicate. The first version can be built in weeks. The moat ---      |
| correction data, hospital integration, federated models --- takes     |
| years to accumulate. Starting now is the only way to own that moat.   |
+=======================================================================+
+-----------------------------------------------------------------------+

*MediScribe India · MIT Manipal, MAHE · Manipal -- 576104 · March 2026*

Shubham Singh · 230911464 · shubham@learner.manipal.edu
