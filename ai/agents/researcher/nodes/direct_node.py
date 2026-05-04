def direct_node(state, llm):
    print("***** Running Direct Summary Node *****")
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
        summary = response.content
        print(f"Summary generated ({len(summary)} chars).\n")
    except Exception as e:
        print(f"Summary API Error: {e}")
        return {"error": str(e), "summary": ""}
    
    return {"summary": summary}
