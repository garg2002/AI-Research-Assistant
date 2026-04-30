def route_decision(state):
    if state["user_search"]:
        return "enhanced_query"
    else:
        return "direct_node"