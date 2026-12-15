from dataclasses import dataclass, field
from typing import Any, Callable


@dataclass
class ToolSpec:
    """分析工具的统一描述，供 Agent 选择与参数校验。"""

    name: str
    description: str
    input_schema: dict[str, Any]
    output_schema: dict[str, Any] = field(default_factory=dict)
    domain: str = "general"
    handler: Callable[..., Any] | None = None


_TOOLS: dict[str, ToolSpec] = {}


def register(spec: ToolSpec) -> ToolSpec:
    _TOOLS[spec.name] = spec
    return spec


def get(name: str) -> ToolSpec | None:
    return _TOOLS.get(name)


def list_tools(domain: str | None = None) -> list[ToolSpec]:
    tools = list(_TOOLS.values())
    if domain:
        tools = [t for t in tools if t.domain == domain]
    return tools
