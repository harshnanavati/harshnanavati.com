// The resume as structured text for the /resume page. It mirrors
// HarshNanavati_AppliedAIEngineer_Resume_2026.pdf (neither carries a phone number).
// Update both together.

/** One resume bullet. `href` links a project's name to its case study. */
type Point = { lead: string; text: string; href?: string };

export const RESUME_PDF = '/resume/HarshNanavati_AppliedAIEngineer_Resume_2026.pdf';

export const RESUME = {
  headline: 'Applied AI Engineer: LLMs, RAG, agentic systems and evaluation',
  summary:
    'Applied AI engineer with 2+ years shipping production LLM systems end to end: enterprise RAG, agentic pipelines with automated verification, real-time self-hosted LLM services and GPU computer vision, for a US client and in-house products. The largest serves 8,800+ people, and others cut manual work by an estimated 40–70%. I let the LLM interpret and code decide, test my own systems, and own the full path to deployment.',
  skills: [
    {
      group: 'GenAI',
      items: 'LLMs, RAG, agentic workflows, function calling, LangGraph, LangChain, OpenAI API, on-device LLMs (llama.cpp, GGUF), Ollama, structured outputs, prompt engineering, guardrails, verification harnesses, human-in-the-loop',
    },
    {
      group: 'Retrieval and evaluation',
      items: 'FAISS, vector search, OpenAI embeddings, Docling, chunking strategies, reranking, citation grounding, RAG evaluation (RAGAS)',
    },
    {
      group: 'ML and computer vision',
      items: 'PyTorch, scikit-learn, FaceNet/MTCNN, YOLOv8, ONNX, Elo and probabilistic models, backtesting',
    },
    { group: 'Deployment and MLOps', items: 'Docker, Docker Compose, Nginx, Prometheus and Grafana, CI/CD (GitHub Actions)' },
    {
      group: 'Engineering',
      items: 'Python, FastAPI, asyncio, REST APIs, SQL Server, PostgreSQL, MongoDB, Redis, Spark/Scala, Git, Angular',
    },
  ],
  experience: [
    {
      role: 'SDE – Artificial Intelligence (Applied AI Engineer)',
      company: 'Masterly Solutions Pvt. Ltd.',
      where: 'Ahmedabad, India',
      when: 'Oct 2024 – present',
      note: 'Building in-house AI products, and four live client systems for one US organization.',
      points: <Point[]>[
        {
          lead: 'RAG Support Chatbot – Customer Support Assistant',
          href: '/work/rag-support-chatbot/',
          text: 'handled 30,000+ questions for 8,800+ people in production since May 2025, ~86% without a fallback reply; a staff correction loop writes fixes back into the knowledge base (an estimated 60% fewer escalations); RAGAS faithfulness 0.89; 0 of 12 off-topic and injection tests leaked.',
        },
        {
          lead: 'DocuPilot – Enterprise RAG Platform',
          href: '/work/docupilot/',
          text: 'cut procedure questions to supervisors by an estimated 40% for 600+ staff across 14 document categories, with Docling ingestion (OCR and tables), structure-aware chunking with page provenance, and text-embedding-3-small with FAISS retrieval over 12,000+ chunks (sub-100 ms median) with reranking.',
        },
        {
          lead: 'DocuPilot – Answer Grounding & Guardrails',
          href: '/work/docupilot/#key-decisions',
          text: 'GPT-4o-mini answers constrained by answer-grounded citation selection and a two-stage citation gate; role-based document access (0 leaks in 66 access attacks) and JWT auth.',
        },
        {
          lead: 'CrickPal Intelligence Layer – AI Win-Prediction Platform',
          href: '/work/crickpal-intelligence-layer/',
          text: 'an LLM agent turns analysts’ plain-English specs into feature code, gated by an automated verification harness (golden examples, symmetry, replay-based leakage, determinism) with self-repair and human approval; Elo baseline at log-loss 0.643 and Brier 0.227 over 4.1k T20Is; ~800 automated tests.',
        },
        {
          lead: 'CrickPal AI Summary – Real-Time LLM Commentary Engine',
          href: '/work/crickpal-ai-summary/',
          text: 'live ball-by-ball data turned into match summaries on self-hosted Ollama; incremental summaries keep prompts flat; exactly-once batching on a single instance, a circuit breaker.',
        },
        {
          lead: 'AI Face Matching System – GPU Photo-Tagging Pipeline',
          href: '/work/ai-face-matching/',
          text: 'cut manual photo tagging by an estimated 70% with an unattended MTCNN and FaceNet pipeline: a fault-tolerant job queue with retry budgets, stale-lease recovery and an embedding cache across three SQL Server databases; extended to video with YOLOv8 detection, exported to ONNX and run with DirectML.',
        },
        {
          lead: 'QuantumCopilot – AI Loan & Financial Assistant',
          href: '/work/quantumcopilot/',
          text: 'maps plain-English queries to typed parameters (structured outputs) for 6 loan products; parallel scenarios (an estimated 3x faster), multi-turn memory, 8 Uvicorn workers.',
        },
        {
          lead: 'On-Device Finance Assistant – Offline AI for a Money App',
          href: '/work/on-device-finance-assistant/',
          text: 'still in development; chose a 2B model by testing 8 small LLMs on phones; it calls my exact-paise engine (Python, then Dart); memory tests rose from 24 to 33 of 42.',
        },
        {
          lead: 'Concierge Chatbot – Long-Context Visitor Assistant',
          href: '/work/concierge-chatbot/',
          text: 'redesigned from a RAG pipeline to ~50 FAQs in one cached prompt, with single-call intent routing and fixed replies for out-of-scope requests.',
        },
      ],
    },
    {
      role: 'Intern – Data Science & Big Data',
      company: 'Deloitte Haskins & Sells LLP',
      where: 'Remote, Ahmedabad, India',
      when: 'Jun 2023 – May 2024',
      note: '',
      points: <Point[]>[
        {
          lead: '',
          text: 'Used Spark, Scala and SQL for entity-resolution and anomaly-detection analyses on large-scale financial datasets.',
        },
        { lead: '', text: 'Built Power BI dashboards for enterprise audit reporting workflows.' },
      ],
    },
  ],
  project: {
    title: 'ViperMind – Multi-Agent Python Tutor',
    href: '/work/vipermind/',
    text: 'Personal project: a LangGraph router over four GPT-4 agents; code grades answers against an LLM-written key; Redis cache, PostgreSQL and a 7-service Docker Compose stack with monitoring.',
  },
  research: {
    title: 'Blockchain-Driven Federated Learning for Parkinson’s Detection',
    text: 'M.Tech research: privacy-preserving diagnosis combining federated learning, blockchain-based model traceability and explainable AI.',
  },
  education: [
    { degree: 'M.Tech, Data Science', school: 'Nirma University, Ahmedabad', detail: 'CGPA 8.79/10', when: '2022 – 2024' },
    {
      degree: 'B.E., Computer Engineering',
      school: 'LDRP-ITR, Gandhinagar',
      detail: 'CGPA 8.75/10',
      when: '2017 – 2021',
    },
  ],
};
