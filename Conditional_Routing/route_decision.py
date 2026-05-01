def route_decision(state):
    if state["user_search"]:
        return "search"
    else:
        return "direct"