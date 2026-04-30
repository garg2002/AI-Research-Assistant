from langchain_core.language_models import BaseChatModel
from state import GraphState

def planner_node(state: GraphState, llm: BaseChatModel):
    print("***** Running Planner Agent *****")
    prompt = f"""
    You are an intelligent AI planner.

    Decide if the query needs web search.

    Rules:
    - Use search for: latest info, news, trends, unknown topics
    - Skip search for: basic concepts, definitions, common knowledge

    Query: {state['query']}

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