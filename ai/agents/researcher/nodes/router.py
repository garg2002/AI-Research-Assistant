def route_decision(state):
    if state.get("user_search"):
        return "search"
    else:
        return "direct"
