from dotenv import load_dotenv, find_dotenv
load_dotenv(find_dotenv())

from langgraph.graph import StateGraph, END
from langchain_google_genai import ChatGoogleGenerativeAI

from ddgs import DDGS
from Query_Enhancer.enhanced_query import enhanced_query
from Search_Tool_Node.search_node import search_node
from Summarizer_Node.summarize_node import summarize_node
from No_Search_Summary.direct_node import direct_node
from Report_Generator.report_node import report_generator_node
from Planner_Agent.planner_node import planner_node
from Conditional_Routing.route_decision import route_decision


search_tool = DDGS()

from state import GraphState

import os

def get_llm():
    provider = os.getenv("LLM_PROVIDER")
    if provider == "openai":
        from langchain_openai import ChatOpenAI
        return ChatOpenAI(model=os.getenv("LLM_MODEL", "gpt-4o-mini"), temperature=0.7)
    else:
        return ChatGoogleGenerativeAI(model=os.getenv("LLM_MODEL", "gemini-1.5-flash"), temperature=0.7)

# llm object
llm = get_llm()

#workflow of graph
graph = StateGraph(GraphState)

#nodes
graph.add_node('enhanced_query', lambda state: enhanced_query(state, llm))
graph.add_node('planner_node', lambda state: planner_node(state, llm))
graph.add_node('search_node', lambda state: search_node(state, search_tool))
graph.add_node('summarize_node', lambda state: summarize_node(state, llm))
graph.add_node('direct_node', lambda state: direct_node(state, llm))
graph.add_node('report_generator_node', lambda state: report_generator_node(state, llm))

#set entry point
graph.set_entry_point("planner_node")

"""
EXECUTION FLOW:
1. planner_node          -> Decides the path based on query complexity.
    /           \
  (if true)    (if false)
    /             \
2a. enhanced_query 2b. direct_node (Skips search for basic facts)
    |               |
3a. search_node     |
    |               |
4a. summarize_node  |
    \             /
5. report_generator_node  -> Compiles final response.
6. END                    -> Returns result to user.
"""

# edges

#conditional edge
graph.add_conditional_edges(
    'planner_node',
    route_decision,
    {
        "enhanced_query": "enhanced_query",
        "direct_node": "direct_node"
    }
)

graph.add_edge('enhanced_query', 'search_node')
graph.add_edge('search_node', 'summarize_node')
graph.add_edge('summarize_node', 'report_generator_node')
graph.add_edge('direct_node', 'report_generator_node')
graph.add_edge('report_generator_node', END)

# build
graph = graph.compile()

#display the graph
print(graph.get_graph().draw_ascii())

user_input = input("Enter the topic here: ")
result = graph.invoke({
    "query": user_input,
    "chat_history": []
})

print("\n=== FINAL RESPONSE ===")
print(result["final_response"])