import json
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
import sys
from agents.researcher.graph import compiled_graph

class SimpleHTTPRequestHandler(BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(200, "ok")
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header("Access-Control-Allow-Headers", "X-Requested-With, Content-type")
        self.end_headers()

    def do_POST(self):
        if self.path == '/api/chat':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data.decode('utf-8'))
                query = data.get('query', '')
                
                print(f"Invoking graph with query: {query}")
                result = compiled_graph.invoke({
                    "query": query,
                    "chat_history": []
                })
                
                response_data = {
                    "response": result.get("final_response", "No response generated.")
                }
                
                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(json.dumps(response_data).encode('utf-8'))
            except (BrokenPipeError, ConnectionResetError):
                print("Client disconnected before response could be sent.")
            except Exception as e:
                print(f"Error executing graph: {e}", file=sys.stderr)
                try:
                    self.send_response(500)
                    self.send_header('Content-type', 'application/json')
                    self.send_header('Access-Control-Allow-Origin', '*')
                    self.end_headers()
                    self.wfile.write(json.dumps({"error": str(e)}).encode('utf-8'))
                except (BrokenPipeError, ConnectionResetError):
                    print("Client disconnected while sending error response.")
        else:
            self.send_response(404)
            self.end_headers()

def run(server_class=ThreadingHTTPServer, handler_class=SimpleHTTPRequestHandler, port=8000):
    server_address = ('', port)
    httpd = server_class(server_address, handler_class)
    print(f'Starting Threaded Python LangGraph server on port {port}...')
    httpd.serve_forever()

if __name__ == '__main__':
    run()
