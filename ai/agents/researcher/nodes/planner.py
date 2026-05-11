from ai.agents.researcher.prompts.researcher_prompts import PLANNER_PROMPT

def planner_node(state, llm):
    print("***** Running Planner Agent *****")
    prompt = PLANNER_PROMPT.format(query=state.get('query', ''))
    try:
        response = llm.invoke(prompt)
        decision = response.content.lower()
        print(f"Decision: {decision}")
    except Exception as e:
        print(f"API Error in planner_node: {e}")
        return {"error": str(e)}
    
    return {
        "user_search": "true" in decision,
        "enhanced_query": state.get("query", "")
    }
