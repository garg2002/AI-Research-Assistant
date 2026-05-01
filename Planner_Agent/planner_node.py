from langchain_core.language_models import BaseChatModel
from state import GraphState

def planner_node(state: GraphState, llm: BaseChatModel):
    print("***** Running Planner Agent *****")
    prompt = f"""
    You are an intelligent AI planner.

    Decide if the query needs web search.

    Query: {state['query']}

    STRICT RULES:
    - You MUST decide based on CURRENT year (2027)
    - Skip search for topics that were stable before 2025
    - Use search ONLY for: recent events, breaking news, 2025+ trends, future predictions
    If query contains unknown or invalid entities:
    - correct it OR ask for clarification
    
    If entity is unknown:
    - correct query OR flag it

    If model name invalid:
    - Correct it

    Return ONLY:
    {{
        "use_search": true/false,
        "reason": "short explanation"
    }}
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