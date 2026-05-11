import json
from http.server import BaseHTTPRequestHandler
from typing import Any


def send_sse(handler: BaseHTTPRequestHandler, event_name: str, payload: dict[str, Any]) -> None:
    message = {"event": event_name, **payload}
    handler.wfile.write(f"data: {json.dumps(message)}\n\n".encode("utf-8"))
    handler.wfile.flush()
