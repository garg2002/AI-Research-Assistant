from langchain_google_genai import ChatGoogleGenerativeAI
from state import GraphState

def report_generator_node(state: GraphState, llm: ChatGoogleGenerativeAI):
    print("***** Running Report Generator Node *****")
    prompt = f"""
    Create a structured report:
    
    Topic: {state['query']}
    
    Summary:
    {state['summary']}
    
    Include:
    - Introduction
    - Key Insights
    - Real-world applications
    - Conclusion
    """
    try:
        response = llm.invoke(prompt)
        final_response = response.content
    except Exception as e:
        print(f"API Error in report_generator_node: {e}")
        final_response = "Could not generate report due to API overload/error."
        
    print(f"Final Report generated ({len(final_response)} chars).\n")
    return {"final_response": final_response, "chat_history": state.get("chat_history", []) + [state["query"]]}