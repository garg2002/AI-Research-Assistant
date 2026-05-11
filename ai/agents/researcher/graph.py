from langgraph.graph import StateGraph, END

from ai.agents.researcher.state import GraphState
from ai.agents.researcher.nodes.planner import planner_node
from ai.agents.researcher.nodes.enhanced_query import enhanced_query
from ai.core.llm import get_llm
from ai.core.tools.search import search_node
from ai.agents.researcher.nodes.direct_node import direct_node
from ai.agents.researcher.nodes.research import research_node
from ai.agents.researcher.nodes.critic import critic_node
from ai.agents.researcher.nodes.writer import writer_node
from ai.agents.researcher.nodes.router import route_decision


def call_node(state: GraphState, node_func):
    model_name = state.get("model_name")
    llm_instance = get_llm(model_name)
    return node_func(state, llm_instance)

graph = StateGraph(GraphState)

graph.add_node("planner", lambda s: call_node(s, planner_node))
graph.add_node("enhance", lambda s: call_node(s, enhanced_query))
graph.add_node("search", lambda s: search_node(s))
graph.add_node("direct", lambda s: call_node(s, direct_node))
graph.add_node("research", lambda s: call_node(s, research_node))
graph.add_node("critic", lambda s: call_node(s, critic_node))
graph.add_node("writer", lambda s: call_node(s, writer_node))

graph.set_entry_point("planner")

graph.add_conditional_edges(
    "planner",
    route_decision,
    {
        "search": "enhance",
        "direct": "direct"
    }
)

graph.add_edge("enhance", "search")
graph.add_edge("search", "research")

graph.add_edge("direct", "research")

graph.add_edge("research", "critic")
graph.add_edge("critic", "writer")

graph.add_edge("writer", END)

compiled_graph = graph.compile()
