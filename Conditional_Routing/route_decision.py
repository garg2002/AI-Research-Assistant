def route_decision(state):
    if state["user_search"]:
        return "search_node"
    else:
        return "summarize_node"