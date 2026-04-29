from dotenv import load_dotenv, find_dotenv
# Load env variables first to ensure they are available to imported modules
load_dotenv(find_dotenv())

from langgraph.graph import StateGraph, END, START
from langchain_google_genai import ChatGoogleGenerativeAI

from duckduckgo_search import DDGS
from Query_Enhancer.enhanced_query import enhanced_query
from Search_Tool_Node.search_node import search_node
from Summarizer_Node.summarize_node import summarize_node
from Report_Generator.report_node import report_generator_node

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
graph.add_node('search_node', lambda state: search_node(state, search_tool))
graph.add_node('summarize_node', lambda state: summarize_node(state, llm))
graph.add_node('report_generator_node', lambda state: report_generator_node(state, llm))

# edges
graph.add_edge(START, 'enhanced_query')
graph.add_edge('enhanced_query', 'search_node')
graph.add_edge('search_node', 'summarize_node')
graph.add_edge('summarize_node', 'report_generator_node')
graph.add_edge('report_generator_node', END)

# build
graph = graph.compile()

#display the graph
print(graph.get_graph().draw_ascii())

user_input = input("Enter the topic here: ")
result = graph.stream({
    "query": user_input
})

for step in result:
    # step is a dict mapping node_name -> node_state_updates
    for node_name, node_state in step.items():
        if "final_response" in node_state:
            print("\n=== FINAL RESPONSE ===")
            print(node_state["final_response"])