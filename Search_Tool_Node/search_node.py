from state import GraphState

def search_node(state: GraphState, search):
    print("***** Running Search Node *****")

    error = None 

    for attempt in range(2):
        try:
            result = search.text(state["enhanced_query"], max_results=5)
            texts = [t.get('body', '') for t in result] if result else []

            print(f"Found {len(texts)} results from DuckDuckGo.\n")

            return {"search_results": texts}  # ✅ return immediately

        except Exception as e:
            print(f"Search API Error: {e}")
            error = str(e)

    # only runs if all retries fail
    return {"error": error, "search_results": []}