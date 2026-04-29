from langchain_google_genai import ChatGoogleGenerativeAI
from state import GraphState

def summarize_node(state: GraphState, llm: ChatGoogleGenerativeAI):
    print("***** Running Summarize Node *****")
    content = "\n\n".join(state.get("search_results", []))
    history = "\n".join(state.get("chat_history", []))

    prompt = f"""
    Previous Conversation:
    {history}
    
    Current topic:
    {state['query']}
    
    Documents to Summarize:
    {content}
    
    Give a clear structured summary.
    """
    try:
        response = llm.invoke(prompt)
        summary = response.content
    except Exception as e:
        print(f"API Error in summarize_node: {e}")
        summary = "Could not generate summary due to API overload/error."
        
    print(f"Summary generated ({len(summary)} chars).\n")
    return {"summary": summary}