from ai.agents.researcher.prompts.researcher_prompts import CRITIC_PROMPT

def critic_node(state, llm):
    print("***** Running Critic Agent Node *****")
    prompt = CRITIC_PROMPT.format(
        enhanced_query=state.get('enhanced_query', ''),
        research_notes=state.get('research_notes', '')
    )
    try:
        response = llm.invoke(prompt)
        critique = response.content
        print("\n=== CRITIQUE ===")
        print(critique)
    except Exception as e:
        print(f"Critic Error: {e}")
        critique = ""

    return {"critique": critique}
