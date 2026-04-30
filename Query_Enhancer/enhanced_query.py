from langchain_core.language_models import BaseChatModel
from state import GraphState

def enhanced_query(state: GraphState, llm: BaseChatModel):
    print("***** Running Enhanced Query Node *****")
    
    prompt = f"""
Rewrite the following into a clean, concise search query.

Query: {state['query']}

Rules:
- Return ONLY the improved query
- No explanation
- No bullet points
- No formatting

Output:
"""
    try:
        response = llm.invoke(prompt)
        enhanced_q = response.content.strip().replace("\n", " ")
    except Exception as e:
        print(f"API Error in enhanced_query: {e}")
        enhanced_q = state['query']
        
    print(f"Enhanced Query -> {enhanced_q}\n")
    return {"enhanced_query": enhanced_q}