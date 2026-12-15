"""平台适配层：把 CSS / 云平台的差异隔离在 Gateway 后面。

当前提供三种模式：
- mock：内置模块清单，适合演示；
- file：读取导出的 JSON（modules.json / tasks.json），适合无 API 的公司环境；
- http：预留，拿到公司 API 后再实现。

系统其余部分只依赖 PlatformGateway 协议，不直接依赖 CSS 数据结构。
"""

import json
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Protocol


@dataclass
class ModuleInfo:
    name: str
    description: str
    category: str = "standard"


@dataclass
class TaskInfo:
    id: str
    module: str
    status: str
    result_url: str | None = None


class PlatformGateway(Protocol):
    def list_modules(self) -> list[ModuleInfo]: ...

    def get_task(self, task_id: str) -> TaskInfo | None: ...


class MockGateway:
    """内置演示数据，不连接任何公司系统。"""

    MODULES = [
        ModuleInfo("pre_analysis", "初分析：质控、鉴定、定量基础结果", "初分析"),
        ModuleInfo("diff_statistics", "差异统计：FC、P value、FDR、火山图、热图", "标准分析"),
        ModuleInfo("functional_annotation", "功能注释：GO、KEGG、COG、Reactome 等", "标准分析"),
        ModuleInfo("PPI", "蛋白互作网络", "标准分析"),
        ModuleInfo("Enrich", "GO / KEGG / Reactome 富集分析与气泡图", "个性化"),
        ModuleInfo("GSEA", "基因集富集分析：NES、FDR、leading edge", "个性化"),
        ModuleInfo("CIBERSORT", "免疫细胞相对比例估计", "个性化"),
        ModuleInfo("survival", "生存分析：KM 曲线、Cox 等", "个性化"),
    ]

    def __init__(self) -> None:
        self._tasks: dict[str, TaskInfo] = {}

    def list_modules(self) -> list[ModuleInfo]:
        return list(self.MODULES)

    def get_task(self, task_id: str) -> TaskInfo | None:
        return self._tasks.get(task_id)


class FileGateway:
    """读取人工导出的 JSON，适合 CSS 不开放 API 的场景。"""

    def __init__(self, data_dir: str) -> None:
        self.data_dir = Path(data_dir)

    def list_modules(self) -> list[ModuleInfo]:
        path = self.data_dir / "modules.json"
        if not path.exists():
            return []
        items = json.loads(path.read_text(encoding="utf-8"))
        return [ModuleInfo(**item) for item in items]

    def get_task(self, task_id: str) -> TaskInfo | None:
        path = self.data_dir / "tasks.json"
        if not path.exists():
            return None
        items = json.loads(path.read_text(encoding="utf-8"))
        for item in items:
            if item.get("id") == task_id:
                return TaskInfo(**item)
        return None


def get_gateway() -> PlatformGateway:
    from app.core.config import settings

    if settings.platform_mode == "file":
        return FileGateway(settings.platform_data_dir)
    # http 模式等拿到公司 API 后再实现，接口保持不变。
    return MockGateway()


def module_dicts() -> list[dict]:
    return [asdict(m) for m in get_gateway().list_modules()]
