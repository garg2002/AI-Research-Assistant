from langchain_google_genai import ChatGoogleGenerativeAI
from state import GraphState

def planner_node(state: GraphState, llm: ChatGoogleGenerativeAI):
    print("***** Running Planner Agent *****")
    prompt = f"""
You are an expert research planner. Based on the user query:
    
Query: {state['query']}

Determine if this is a topic needing factual or web-based research or a personal/opinion query.

Answer Only true or false
"""
    try:
        response = llm.invoke(prompt)
        decision = response.content.lower()
        print(f"Decision: {decision}")
        
    except Exception as e:
        print(f"API Error in planner_node: {e}")
        return {"error": str(e)}
    
    return {
            "user_search": "true" in decision,
            "enhanced_query": state["query"]
        }