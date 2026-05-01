from state import GraphState
from langchain_core.language_models import BaseChatModel

def critic_node(state: GraphState, llm: BaseChatModel):
    print("***** Running Critic Agent Node *****")

    prompt = f"""
You are a strict AI critic.

STRICT RULES:
- Do NOT write the final answer
- Only analyze and critique the research
- Be harsh and precise

Topic: {state['enhanced_query']}

Research Notes:
{state['research_notes']}

Provide:

1. Missing points
2. Incorrect or doubtful facts
3. Weak or vague explanations
4. Improvements needed
5. Any hallucination risks

Be concise and analytical.
"""

    try:
        response = llm.invoke(prompt)
        critique = response.content
        print("\n=== CRITIQUE ===")
        print(critique)
    except Exception as e:
        print(f"Critic Error: {e}")
        critique = ""

    return {"critique": critique}