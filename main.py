from dotenv import load_dotenv, find_dotenv
from langgraph.graph import StateGraph, END
from langchain_openai import ChatOpenAI
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_groq import ChatGroq
from ddgs import DDGS
from Query_Enhancer.enhanced_query import enhanced_query
from Search_Tool_Node.search_node import search_node
from No_Search_Summary.direct_node import direct_node
from Planner_Agent.planner_node import planner_node
from Conditional_Routing.route_decision import route_decision
from Writer_Agent.writer_agent import writer_node
from Critic_Agent.critic_agent import critic_node
from Research_Agent.research_agent import research_node
from state import GraphState
import os

load_dotenv(find_dotenv())
search_tool = DDGS()


# ---------------------------
# LLM Setup
# ---------------------------
def get_llm():
    provider = os.getenv("LLM_PROVIDER")
    
    if provider == "openai":
        return ChatOpenAI(
            model=os.getenv("LLM_MODEL", "gpt-4o-mini"),
            temperature=0.7
        )
    elif provider == "groq":
        return ChatGroq(
            model=os.getenv("LLM_MODEL", "llama-3.3-70b-versatile"),
            temperature=0.7
        )
    else:
        return ChatGoogleGenerativeAI(
            model=os.getenv("LLM_MODEL", "gemini-1.5-flash"),
            temperature=0.7
        )

llm = get_llm()

#workflow of graph
graph = StateGraph(GraphState)

#nodes
graph.add_node("planner", lambda s: planner_node(s, llm))
graph.add_node("enhance", lambda s: enhanced_query(s, llm))
graph.add_node("search", lambda s: search_node(s, search_tool))
graph.add_node("direct", lambda s: direct_node(s, llm))

graph.add_node("research", lambda s: research_node(s, llm))
graph.add_node("critic", lambda s: critic_node(s, llm))
graph.add_node("writer", lambda s: writer_node(s, llm))

#set entry point
graph.set_entry_point("planner")

"""
EXECUTION FLOW:
1. planner (Entry Point)
    /           \
  (if search)  (if direct)
    /             \
2a. enhance      2b. direct
    |               |
3a. search          |
    \              /
     \            /
      4. research
           |
       5. critic
           |
       6. writer
           |
          END
"""

# ---------------------------
# Conditional Routing
# ---------------------------
graph.add_conditional_edges(
    "planner",
    route_decision,
    {
        "search": "enhance",   # if search needed
        "direct": "direct"     # if not needed
    }
)


# ---------------------------
# Flow
# ---------------------------

# Search path
graph.add_edge("enhance", "search")
graph.add_edge("search", "research")

# Direct path
graph.add_edge("direct", "research")

# Multi-agent pipeline
graph.add_edge("research", "critic")
graph.add_edge("critic", "writer")

# End
graph.add_edge("writer", END)

# build
graph = graph.compile()

#display the graph
print(graph.get_graph().draw_ascii())

user_input = input("Enter the topic here: ")
result = graph.invoke({
    "query": user_input,
    "chat_history": []
})

print("\n\n\n=== FINAL RESPONSE ===")
print(result["final_response"])