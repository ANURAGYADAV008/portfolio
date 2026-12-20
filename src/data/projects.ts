export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  detail: string;
  year: string;
  blurb: string;
  points: readonly string[];
  stack: readonly string[];
  links: readonly ProjectLink[];
};

export const projects: readonly Project[] = [
  {
    name: "mini-vllm",
    detail: "A vLLM-style LLM inference engine",
    year: "2026",
    blurb:
      "A from-scratch LLM inference engine that serves Llama and Qwen models behind a FastAPI server.",
    points: [
      "Paged KV cache with prefix caching to reuse shared prompts and cut memory waste.",
      "Continuous batching keeps the GPU busy across concurrent requests instead of processing them one at a time.",
      "CUDA graphs for low-overhead decode, with a FlashAttention path and PyTorch fallback.",
      "Supports llama, qwen2, qwen3, and qwen3_moe architectures, with a CLI for serving and generation.",
    ],
    stack: [
      "Python",
      "PyTorch",
      "CUDA",
      "FlashAttention",
      "FastAPI",
      "Hugging Face",
    ],
    links: [
      {
        label: "Code",
        href: "https://github.com/ANURAGYADAV008/mini-vllm",
      },
      {
        label: "Benchmarks",
        href: "https://github.com/ANURAGYADAV008/mini-vllm-benchmark-report",
      },
    ],
  },
  {
    name: "RAG-Based E-Commerce Assistant",
    detail: "Agentic RAG e-commerce assistant",
    year: "2026",
    blurb:
      "An agentic shopping assistant over Amazon product data — grounded answers, hybrid retrieval, and a cart that actually works.",
    points: [
      "Hybrid dense + BM25 retrieval in Qdrant, fused with reciprocal rank fusion and reranked by Cohere.",
      "LangGraph shopping agent with intent routing, conversation-aware queries, and structured LLM outputs.",
      "FastAPI + React app with PostgreSQL-backed cart operations, traced end to end in LangSmith.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Qdrant",
      "OpenAI",
      "PostgreSQL",
      "React",
      "Docker",
    ],
    links: [
      {
        label: "Live demo",
        href: "https://frontend-ebon-alpha-84.vercel.app/",
      },
      {
        label: "Backend code",
        href: "https://github.com/ANURAGYADAV008/amazon_ecommerce",
      },
      {
        label: "Frontend code",
        href: "https://github.com/ANURAGYADAV008/frontend",
      },
    ],
  },
  {
    name: "SketchWaves",
    detail: "Real-time collaborative whiteboard",
    year: "2025",
    blurb:
      "A collaborative whiteboard where multiple people can draw on the same canvas, in real time.",
    points: [
      "Real-time canvas sync over WebSockets, with live drawing, shapes, and undo/redo.",
      "Room and session management with JWT auth; board state persisted in MongoDB.",
      "React + Node/Express split, containerized with Docker for reproducible deploys.",
    ],
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "Tailwind CSS",
      "Docker",
    ],
    links: [
      { label: "Live demo", href: "https://sketch-waves.vercel.app/" },
      {
        label: "Code",
        href: "https://github.com/ANURAGYADAV008/SketchWaves",
      },
    ],
  },
  {
    name: "Qwen3-4B Math Reasoning",
    detail: "QLoRA fine-tune for math reasoning",
    year: "2026",
    blurb:
      "A parameter-efficient fine-tune of Qwen3-4B for mathematical reasoning, trained on Google Colab.",
    points: [
      "QLoRA fine-tuning keeps the Qwen3-4B base model quantized to 4-bit while training LoRA adapters.",
      "2,000 OpenMathReasoning samples converted into Qwen's chat-template format for supervised training.",
      "Adapters trained with Hugging Face Transformers, PEFT, TRL, and PyTorch.",
    ],
    stack: [
      "Python",
      "PyTorch",
      "Hugging Face",
      "PEFT",
      "QLoRA",
      "TRL",
      "Colab",
    ],
    links: [
      {
        label: "Code",
        href: "https://github.com/ANURAGYADAV008/FinetuneQwenModel",
      },
    ],
  },
];
