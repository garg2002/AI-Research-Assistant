from langchain_google_genai import ChatGoogleGenerativeAI
from state import GraphState

def summarize_node(state: GraphState, llm: ChatGoogleGenerativeAI):
    print("--- Running Summarize Node ---")
    content = "\n\n".join(state["search_results"])
    prompt = f"Summarize this content:\n{content}"
    try:
        response = llm.stream(prompt)
        summary = ""
        for chunk in response:
            summary += chunk.text
    except Exception as e:
        print(f"API Error in summarize_node: {e}")
        summary = "Could not generate summary due to API overload/error."
        
    print(f"Summary generated ({len(summary)} chars).\n")
    return {"summary": summary}