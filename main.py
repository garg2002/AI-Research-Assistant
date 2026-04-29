from dotenv import load_dotenv, find_dotenv
load_dotenv(find_dotenv())

from langgraph.graph import StateGraph
from langchain_google_genai import ChatGoogleGenerativeAI

from duckduckgo_search import DDGS
from Query_Enhancer.enhanced_query import enhanced_query
from Search_Tool_Node.search_node import search_node
from Summarizer_Node.summarize_node import summarize_node
from Report_Generator.report_node import report_generator_node
from Planner_Agent.planner_node import planner_node
from Conditional_Routing.route_decision import route_decision


search_tool = DDGS()

from state import GraphState

# llm object
llm = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash", 
    temperature=0.7,
)

#workflow of graph
graph = StateGraph(GraphState)

#nodes
graph.add_node('enhanced_query', lambda state: enhanced_query(state, llm))
graph.add_node('planner_node', lambda state: planner_node(state, llm))
graph.add_node('search_node', lambda state: search_node(state, search_tool))
graph.add_node('summarize_node', lambda state: summarize_node(state, llm))
graph.add_node('report_generator_node', lambda state: report_generator_node(state, llm))

#set entry point
graph.set_entry_point("planner_node")

# edges
graph.add_edge('enhanced_query', 'planner_node')

#conditional edge
graph.add_conditional_edges(
    'planner_node',
    route_decision,
    {
        "search_node": "search_node",
        "summarize_node": "summarize_node"
    }
)

graph.add_edge('search_node', 'summarize_node')
graph.add_edge('summarize_node', 'report_generator_node')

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