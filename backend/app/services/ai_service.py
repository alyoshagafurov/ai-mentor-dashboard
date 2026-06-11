"""AI mentor reply generation.

If ``OPENAI_API_KEY`` is configured this is where a real LLM call would go.
Out of the box it ships a polished, deterministic *mock mentor* so the whole
product is fully functional offline — responses include markdown, code blocks
and a coaching tone, and they stream token-by-token.
"""

import asyncio
import random
import re
from collections.abc import AsyncGenerator

from app.core.config import settings

_GREETING = (
    "Great question — let's break this down together. "
    "Here's how I'd approach it as your mentor:\n\n"
)

_CODE_RESPONSE = """\
Here's a clean, production-minded way to structure that:

```python
from fastapi import APIRouter, Depends

router = APIRouter(prefix="/items", tags=["items"])

@router.get("/{item_id}")
async def read_item(item_id: str, db = Depends(get_db)):
    item = await ItemRepository(db).get(item_id)
    if not item:
        raise HTTPException(404, "Item not found")
    return item
```

**Why this works**

- The route stays thin — business logic lives in the repository.
- Dependencies (`get_db`) are injected, which makes testing trivial.
- Errors are explicit and typed.

Want me to walk through how to add validation or tests next?"""

_LEARNING_RESPONSE = """\
Love the ambition. Here's a focused **2-week plan** to level up:

1. **Days 1–3 — Fundamentals.** Rebuild a small project from scratch without tutorials.
2. **Days 4–7 — Patterns.** Study one real codebase and mimic its structure.
3. **Days 8–11 — Depth.** Pick one hard topic and go three levels deeper than comfortable.
4. **Days 12–14 — Ship.** Build something tiny but *complete*, end to end.

> The goal isn't to consume more — it's to **produce under constraint**.

Tell me which area feels weakest and I'll tailor the plan."""

_DEFAULT_RESPONSE = """\
Here's how I'd think about it:

- **Clarify the goal.** What does "done" actually look like?
- **Find the smallest next step.** Momentum beats perfection.
- **Measure feedback.** Ship, observe, adjust — fast loops win.

A useful mental model: treat every problem as a system with inputs, a process,
and outputs. Optimize the process and the outputs follow.

What's the specific context? Give me a bit more and I'll get concrete."""


def _select(prompt: str) -> str:
    p = prompt.lower()
    if any(k in p for k in ("code", "python", "function", "api", "bug", "fastapi", "react")):
        return _GREETING + _CODE_RESPONSE
    if any(k in p for k in ("learn", "study", "improve", "practice", "career", "roadmap")):
        return _GREETING + _LEARNING_RESPONSE
    if any(k in p for k in ("hi", "hello", "hey")):
        return (
            "Hey! I'm your AI Mentor. I can help you learn faster, debug code, "
            "plan projects, and stay accountable. **What are we working on today?**"
        )
    return _GREETING + _DEFAULT_RESPONSE


def generate_reply(prompt: str, history: list[str] | None = None) -> str:
    """Return the full mentor reply for a prompt."""
    return _select(prompt)


async def stream_reply(
    prompt: str, history: list[str] | None = None
) -> AsyncGenerator[str, None]:
    """Yield the reply in small chunks to emulate live token streaming."""
    if settings.OPENAI_API_KEY:
        # Real provider integration would stream here.
        pass

    reply = _select(prompt)
    # Split into words + whitespace runs so the exact markdown is reconstructed.
    for token in re.findall(r"\S+|\s+", reply):
        yield token
        if not token.isspace():
            await asyncio.sleep(random.uniform(0.012, 0.03))


def estimate_tokens(text: str) -> int:
    """Rough token estimate (~4 chars/token)."""
    return max(1, len(text) // 4)
