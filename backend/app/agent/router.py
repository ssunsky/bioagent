"""轻量意图路由：知识问答 / 模块推荐 / Skill 评测。"""


def route_question(question: str) -> str:
    q = question.lower()
    rec_phrases = [
        "推荐", "选哪个", "哪个模块", "用什么模块", "用什么工具", "怎么选", "适合什么", "选什么",
        "想做", "要做", "想估计", "想给", "想找", "打算做", "准备做", "先做", "需要做",
        "用什么分析",
    ]
    if any(k in question for k in rec_phrases):
        return "tool_recommend"
    if any(k in q for k in ["skill", "技能", "评测", "测试用例"]):
        return "skill"
    return "kb_qa"


def extract_tech_type(question: str) -> str | None:
    mapping = [
        ("TMT", ["tmt"]),
        ("DIA", ["dia", "4d"]),
        ("Label-free", ["label-free", "label free", "lfq", "非标记"]),
        ("PTM", ["修饰组", "磷酸化", "乙酰化", "糖基化"]),
        ("宏蛋白组", ["宏蛋白"]),
        ("单细胞", ["单细胞"]),
        ("TPP", ["tpp", "热蛋白"]),
    ]
    q = question.lower()
    for tech, keys in mapping:
        if any(k in q for k in keys):
            return tech
    return None
