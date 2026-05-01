from state import GraphState
from langchain_core.language_models import BaseChatModel

def writer_node(state: GraphState, llm: BaseChatModel):
    print("***** Running Writer Agent Node *****")

    prompt = f"""
    You are an expert writer.

    Topic: {state['query']}

    Research Notes:
    {state['research_notes']}

    Critic Feedback:
    {state['critique']}

    STRICT RULES:
    - You MUST fix ALL issues mentioned in critic feedback
    - If critic flags something incorrect → REMOVE or CORRECT it
    - NEVER invent numbers (benchmarks, pricing, compute, accuracy)
    - Any numerical claim MUST be present in research notes
    - Do NOT assume model versions
    - If query contains invalid entity (e.g., Gemini-3):
    → explicitly correct it in the introduction
    - If exact data unavailable → provide qualitative comparison
    - Use known public strengths only
    - Avoid empty or useless tables
    - Only use information from Research Notes unless general knowledge
    - No fluff. No assumptions.
    - Even if exact data is missing, provide useful insights based on known capabilities
    - Include known qualitative strengths of models even if numbers are unavailable
    - Provide meaningful comparison (not generic terms like "High", "Variable")

    Write output in this structure:

    1. Introduction  
    2. Corrected Scope (if needed)  
    3. Key Insights  
    4. Comparison Table  
    5. Real-world Applications  
    6. Addressed Critic Issues  
    7. Conclusion

    Make it professional, clear, and factual.
    """
    
    try:
        response = llm.invoke(prompt)
        final_response = response.content
    except Exception as e:
        print(f"Summary API Error: {e}")
        final_response = ""
    
    return {"final_response": final_response}
    