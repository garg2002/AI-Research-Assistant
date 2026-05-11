# AI Researcher Assistant

Production-oriented LangGraph research assistant with a Python SSE backend and Vite React frontend.

## Structure

```text
AI_Researcher_Assistant/
  ai/
    api/                 HTTP handlers, request schemas, SSE helpers
    agents/researcher/   LangGraph graph, state, nodes, prompts
    core/                Config, LLM provider resolution, reusable tools
    server.py            Compatibility entrypoint
  frontend/
    src/app/             App-level providers
    src/features/chat/   Chat API, model config, and UI
    src/components/      Reusable assistant-ui and base UI components
    src/lib/             Frontend utilities
```

## Backend

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python -m ai.server
```

The backend serves `POST /api/chat` on port `8000` by default and streams SSE frames to the frontend.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Set `VITE_API_BASE_URL` if the backend is not running at `http://127.0.0.1:8000`.
