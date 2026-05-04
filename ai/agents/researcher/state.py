from typing import TypedDict, List

class GraphState(TypedDict):
    query : str
    chat_history: List[str]
    enhanced_query : str
    search_results : List[str]
    # summary : str
    research_notes: str
    critique: str
    user_search: bool
    final_response : str
    error: str
