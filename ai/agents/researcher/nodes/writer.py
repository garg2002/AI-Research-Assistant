from ai.agents.researcher.prompts.researcher_prompts import WRITER_PROMPT

def writer_node(state, llm):
    print("***** Running Writer Agent Node *****")
    prompt = WRITER_PROMPT.format(
        query=state.get('query', ''),
        research_notes=state.get('research_notes', ''),
        critique=state.get('critique', '')
    )
    try:
        response = llm.invoke(prompt)
        final_response = response.content
        print(f"Writer API Response : {final_response}")
    except Exception as e:
        print(f"Writer API Error: {e}")
        final_response = ""
    
    return {"final_response": final_response}
