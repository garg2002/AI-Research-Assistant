from state import GraphState
from langchain_core.language_models import BaseChatModel
from langchain.tools import tool


def research_node(state: GraphState, llm: BaseChatModel):
    print("***** Running Research Agent Node *****")

    content = "\n".join(state.get('search_results', []))

    prompt = f"""
You are a research agent.

STRICT RULES:
- Only extract information from provided content
- Do NOT hallucinate
- If information is missing, say "Not found in sources"
- Do NOT generate or assume model versions
- Only extract versions explicitly present in content
- Ignore unknown model versions (e.g., GPT-5.x unless clearly verified)
- Prefer stable known models (GPT-4, Claude 3, Gemini 1.5+)


Topic: {state['enhanced_query']}

Content:
{content}

Output:
- Key Concepts
- Verified Facts
- Trends
- Applications

Be concise and factual.
""" 

    try:
        response = llm.invoke(prompt)
        research_notes = response.content
        print("\n\n\n=== RESEARCH NOTES ===")
        print(research_notes)
    except Exception as e:
        print(f"Summary API Error: {e}")
        research_notes = ""
    
    return {"research_notes": research_notes}  