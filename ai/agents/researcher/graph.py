import os
from dotenv import load_dotenv, find_dotenv
from langgraph.graph import StateGraph, END
from langchain_openai import ChatOpenAI
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_groq import ChatGroq

from agents.researcher.state import GraphState
from agents.researcher.nodes.planner import planner_node
from agents.researcher.nodes.enhanced_query import enhanced_query
from core.tools.search import search_node
from agents.researcher.nodes.direct_node import direct_node
from agents.researcher.nodes.research import research_node
from agents.researcher.nodes.critic import critic_node
from agents.researcher.nodes.writer import writer_node
from agents.researcher.nodes.router import route_decision

load_dotenv(find_dotenv())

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

# Create State Graph
graph = StateGraph(GraphState)

# Nodes
graph.add_node("planner", lambda s: planner_node(s, llm))
graph.add_node("enhance", lambda s: enhanced_query(s, llm))
graph.add_node("search", lambda s: search_node(s))
graph.add_node("direct", lambda s: direct_node(s, llm))
graph.add_node("research", lambda s: research_node(s, llm))
graph.add_node("critic", lambda s: critic_node(s, llm))
graph.add_node("writer", lambda s: writer_node(s, llm))

# Set entry point
graph.set_entry_point("planner")

# Conditional edges
graph.add_conditional_edges(
    "planner",
    route_decision,
    {
        "search": "enhance",
        "direct": "direct"
    }
)

# Searches path
graph.add_edge("enhance", "search")
graph.add_edge("search", "research")

# Direct path
graph.add_edge("direct", "research")

# Pipeline flow
graph.add_edge("research", "critic")
graph.add_edge("critic", "writer")

# End
graph.add_edge("writer", END)

# compile
compiled_graph = graph.compile()
