from langchain_core.language_models import BaseChatModel
from state import GraphState

def summarize_node(state: GraphState, llm: BaseChatModel):
    print("***** Running Summarize Node *****")
    content = "\n\n".join(state.get("search_results", []))
    history = "\n".join(state.get("chat_history", []))

    prompt = f"""
    Previous Conversation:
    {history}
    Extract high-quality insights:
    Current topic:
    {state['query']}
    
    Documents to Summarize:
    {content}
    
    Provide:
    - Key concepts
    - Important facts
    - Real-world relevance
    - Keep it concise but informative

    Constraint: The entire summary must be strictly less than 200 words. Be direct and avoid fluff.
    """
    try:
        response = llm.invoke(prompt)
        summary = response.content
    except Exception as e:
        print(f"API Error in summarize_node: {e}")
        summary = "Could not generate summary due to API overload/error."
        
    print(f"Summary generated ({len(summary)} chars).\n")
    return {"summary": summary}