from langchain_core.language_models import BaseChatModel
from state import GraphState

def direct_node(state: GraphState, llm: BaseChatModel):
    print("***** Running Direct Summary Node *****")
    prompt = f"""

    Extract clearly:

    {state['query']}

    Include:
    - Definition
    - Example
    - Simple explanation

    Constraint: The entire summary must be strictly less than 200 words. Be direct and avoid fluff.
    """
    try:
        response = llm.invoke(prompt)
        summary = response.content
        print(f"Summary generated ({len(summary)} chars).\n")
    except Exception as e:
        print(f"Summary API Error: {e}")
        summary = """
        """
        return {"error": str(e), "summary": ""}
    
    return {"summary": summary}