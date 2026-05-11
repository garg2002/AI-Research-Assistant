from ai.agents.researcher.prompts.researcher_prompts import RESEARCHER_PROMPT

def research_node(state, llm):
    print("***** Running Research Agent Node *****")
    if not state.get("user_search") and state.get("research_notes"):
        return {"research_notes": state.get("research_notes", "")}

    content = "\n".join(state.get('search_results', []))
    prompt = RESEARCHER_PROMPT.format(
        enhanced_query=state.get('enhanced_query', ''),
        content=content
    )
    try:
        response = llm.invoke(prompt)
        research_notes = response.content
        print("\n\n\n=== RESEARCH NOTES ===")
        print(research_notes)
    except Exception as e:
        print(f"Summary API Error: {e}")
        research_notes = ""
    
    return {"research_notes": research_notes}
