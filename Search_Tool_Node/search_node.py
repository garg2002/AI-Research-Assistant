from state import GraphState

def search_node(state: GraphState, search):
    print("***** Running Search Node *****")
    try:
        result = search.text(state["enhanced_query"], max_results=5)
        texts = [t.get('body', '') for t in result] if result else []
        print(f"Found {len(texts)} results from DuckDuckGo.\n")
    except Exception as e:
        print(f"Search API Error: {e}")
        texts = []
        return {"error": str(e), "search_results": []}
    
    return {"search_results": texts}