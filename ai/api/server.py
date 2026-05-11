import json
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from ai.agents.researcher.graph import compiled_graph
from ai.api.schemas import ChatRequest
from ai.api.sse import send_sse
from ai.core.config import server_settings


class ResearchAssistantHandler(BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        self._send_cors_headers()

    def do_POST(self):
        if self.path != "/api/chat":
            self.send_response(404)
            self.end_headers()
            return

        try:
            request = self._read_chat_request()
        except (json.JSONDecodeError, ValueError) as exc:
            self.send_response(400)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", server_settings.cors_origin)
            self.end_headers()
            self.wfile.write(json.dumps({"error": str(exc)}).encode("utf-8"))
            return

        try:
            self._start_event_stream()
            self._stream_graph_response(request)
            send_sse(self, "done", {"ok": True})
            self.close_connection = True
        except (BrokenPipeError, ConnectionResetError):
            print("Client disconnected.")
        except Exception as exc:
            print(f"Error executing graph: {exc}", file=sys.stderr)
            try:
                send_sse(self, "error", {"message": str(exc)})
                self.close_connection = True
            except Exception:
                pass

    def _send_cors_headers(self) -> None:
        self.send_response(200, "ok")
        self.send_header("Access-Control-Allow-Origin", server_settings.cors_origin)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "X-Requested-With, Content-Type")
        self.end_headers()

    def _read_chat_request(self) -> ChatRequest:
        content_length = int(self.headers.get("Content-Length", "0"))
        if content_length <= 0:
            raise ValueError("Request body is required.")

        raw_body = self.rfile.read(content_length)
        payload = json.loads(raw_body.decode("utf-8"))
        return ChatRequest.from_payload(payload)

    def _start_event_stream(self) -> None:
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream; charset=utf-8")
        self.send_header("Cache-Control", "no-cache, no-transform")
        self.send_header("Connection", "keep-alive")
        self.send_header("Access-Control-Allow-Origin", server_settings.cors_origin)
        self.end_headers()

    def _stream_graph_response(self, request: ChatRequest) -> None:
        for event in compiled_graph.stream(
            {
                "query": request.query,
                "chat_history": [],
                "model_name": request.model,
            },
            stream_mode="values",
        ):
            send_sse(self, "chunk", {"value": event})


def run(
    server_class=ThreadingHTTPServer,
    handler_class=ResearchAssistantHandler,
    host: str = server_settings.host,
    port: int = server_settings.port,
):
    httpd = server_class((host, port), handler_class)
    print(f"Starting SSE LangGraph server on port {port}...")
    httpd.serve_forever()


if __name__ == "__main__":
    run()
