from dataclasses import dataclass


@dataclass(frozen=True)
class ChatRequest:
    query: str
    model: str

    @classmethod
    def from_payload(cls, payload: dict) -> "ChatRequest":
        return cls(
            query=str(payload.get("query", "")).strip(),
            model=str(payload.get("model", "gpt-4o-mini")).strip() or "gpt-4o-mini",
        )
