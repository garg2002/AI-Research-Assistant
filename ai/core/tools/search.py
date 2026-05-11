def search_node(state, search=None):
    print("***** Running Search Node *****")
    if search is None:
        try:
            from ddgs import DDGS

            search = DDGS()
        except ImportError as exc:
            message = "Search dependency 'ddgs' is not installed. Run `pip install -r requirements.txt`."
            print(message)
            return {"error": str(exc), "search_results": []}
        
    error = None 
    for attempt in range(2):
        try:
            result = search.text(state.get("enhanced_query", state.get("query", "")), max_results=5)
            texts = [t.get('body', '') for t in result] if result else []
            print(f"Found {len(texts)} results from DuckDuckGo.\n")
            return {"search_results": texts}
        except Exception as e:
            print(f"Search API Error: {e}")
            error = str(e)

    return {"error": error, "search_results": []}
