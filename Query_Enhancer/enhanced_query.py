from langchain_google_genai import ChatGoogleGenerativeAI
from state import GraphState

def enhanced_query(state: GraphState, llm: ChatGoogleGenerativeAI):
    print("--- Running Enhanced Query Node ---")
    input = f"""Improve this search query: {state['query']}"""
    try:
        response = llm.stream(input)
        enhanced_q = ""
        for chunk in response:
            enhanced_q += chunk.text
    except Exception as e:
        print(f"API Error in enhanced_query: {e}")
        enhanced_q = state['query']
        
    print(f"Enhanced Query -> {enhanced_q}\n")
    return {"enhanced_query": enhanced_q}