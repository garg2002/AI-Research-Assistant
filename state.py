from typing import TypedDict, List

class GraphState(TypedDict):
    query : str
    enhanced_query : str
    search_results : List[str]
    summary : str
    final_response : str
