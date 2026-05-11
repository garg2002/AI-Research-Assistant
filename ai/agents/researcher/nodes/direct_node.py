def direct_node(state, llm):
    print("***** Running Direct Research Node *****")
    prompt = f"""

    Extract clearly:

    {state.get('query', '')}

    Include:
    - Definition
    - Example
    - Simple explanation

    Constraint: The entire summary must be strictly less than 200 words. Be direct and avoid fluff.
    """
    try:
        response = llm.invoke(prompt)
        research_notes = response.content
        print(f"Direct research notes generated ({len(research_notes)} chars).\n")
    except Exception as e:
        print(f"Summary API Error: {e}")
        return {"error": str(e), "research_notes": ""}
    
    return {"research_notes": research_notes}
