from typing import List, TypedDict

class GraphState(TypedDict):
    query: str
    chat_history: List[str]
    enhanced_query: str
    search_results: List[str]
    research_notes: str
    critique: str
    user_search: bool
    final_response: str
    model_name: str
    error: str
