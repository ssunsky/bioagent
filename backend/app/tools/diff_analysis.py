"""轻量蛋白组差异分析（用于 Skill 测试与本地演示）。

不依赖 scipy：Welch t-test p 值用正则化不完全 Beta 函数实现，BH 校正用 numpy。
"""

from __future__ import annotations

import math
from pathlib import Path

import numpy as np
import pandas as pd


def _betacf(a: float, b: float, x: float) -> float:
    MAXIT, EPS, FPMIN = 200, 3e-12, 1e-300
    qab, qap, qam = a + b, a + 1.0, a - 1.0
    c = 1.0
    d = 1.0 - qab * x / qap
    if abs(d) < FPMIN:
        d = FPMIN
    d = 1.0 / d
    h = d
    for m in range(1, MAXIT + 1):
        m2 = 2 * m
        aa = m * (b - m) * x / ((qam + m2) * (a + m2))
        d = 1.0 + aa * d
        c = 1.0 + aa / c
        if abs(d) < FPMIN:
            d = FPMIN
        if abs(c) < FPMIN:
            c = FPMIN
        d = 1.0 / d
        h *= d * c
        aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2))
        d = 1.0 + aa * d
        c = 1.0 + aa / c
        if abs(d) < FPMIN:
            d = FPMIN
        if abs(c) < FPMIN:
            c = FPMIN
        d = 1.0 / d
        delta = d * c
        h *= delta
        if abs(delta - 1.0) < EPS:
            break
    return h


def _betai(a: float, b: float, x: float) -> float:
    if x <= 0.0:
        return 0.0
    if x >= 1.0:
        return 1.0
    bt = math.exp(
        math.lgamma(a + b) - math.lgamma(a) - math.lgamma(b)
        + a * math.log(x) + b * math.log(1.0 - x)
    )
    if x < (a + 1.0) / (a + b + 2.0):
        return bt * _betacf(a, b, x) / a
    return 1.0 - bt * _betacf(b, a, 1.0 - x) / b


def welch_ttest_p(a: np.ndarray, b: np.ndarray) -> float:
    a = np.asarray(a, dtype=float)
    b = np.asarray(b, dtype=float)
    a = a[~np.isnan(a)]
    b = b[~np.isnan(b)]
    na, nb = len(a), len(b)
    if na < 2 or nb < 2:
        return 1.0
    va = np.var(a, ddof=1) / na
    vb = np.var(b, ddof=1) / nb
    if va + vb == 0:
        return 1.0
    t = (np.mean(a) - np.mean(b)) / math.sqrt(va + vb)
    df = (va + vb) ** 2 / ((va ** 2 / (na - 1)) + (vb ** 2 / (nb - 1)))
    x = df / (df + t * t)
    return float(_betai(df / 2.0, 0.5, x))


def bh_fdr(pvals: np.ndarray) -> np.ndarray:
    p = np.asarray(pvals, dtype=float)
    n = len(p)
    if n == 0:
        return p
    order = np.argsort(p)
    ranked = p[order]
    q = ranked * n / np.arange(1, n + 1)
    q = np.minimum.accumulate(q[::-1])[::-1]
    q = np.clip(q, 0.0, 1.0)
    out = np.empty_like(q)
    out[order] = q
    return out


def load_groups(repeat_path: str | Path) -> dict[str, list[str]]:
    groups: dict[str, list[str]] = {}
    for line in Path(repeat_path).read_text(encoding="utf-8", errors="ignore").splitlines():
        line = line.strip()
        if not line:
            continue
        parts = line.replace(" ", "\t").split("\t")
        if len(parts) < 2:
            continue
        samples = [s.strip() for s in parts[0].split(",") if s.strip()]
        group = parts[1].strip()
        groups[group] = samples
    return groups


def _find_col(columns: list[str], sample: str) -> str | None:
    for c in columns:
        if c.strip() == sample:
            return c
    for c in columns:
        if c.strip().lower() == ("intensity " + sample).lower():
            return c
    return None


def analyze(
    ms_path: str | Path,
    repeat_path: str | Path,
    group_a: str,
    group_b: str,
    fc: float = 1.5,
    p_thr: float = 0.05,
    fdr_thr: float = 0.05,
    min_reps: int = 3,
    missing_rate: float = 0.5,
) -> dict:
    groups = load_groups(repeat_path)
    if group_a not in groups or group_b not in groups:
        return {"ok": False, "error": "GROUP_NOT_FOUND", "groups": list(groups.keys())}

    reps_a, reps_b = len(groups[group_a]), len(groups[group_b])
    if reps_a < min_reps or reps_b < min_reps:
        return {
            "ok": False,
            "error": "INSUFFICIENT_REPLICATES",
            "group_a_reps": reps_a,
            "group_b_reps": reps_b,
            "min_reps": min_reps,
        }

    df = pd.read_csv(ms_path, sep="\t", dtype=str)
    columns = [str(c) for c in df.columns]
    cols_a = [_find_col(columns, s) for s in groups[group_a]]
    cols_b = [_find_col(columns, s) for s in groups[group_b]]
    missing = [s for s, c in zip(groups[group_a] + groups[group_b], cols_a + cols_b) if c is None]
    if missing:
        return {"ok": False, "error": "MISSING_SAMPLES", "missing": missing}

    a = df[[c for c in cols_a if c]].apply(pd.to_numeric, errors="coerce").to_numpy(dtype=float, copy=True)
    b = df[[c for c in cols_b if c]].apply(pd.to_numeric, errors="coerce").to_numpy(dtype=float, copy=True)
    a[a <= 0] = np.nan
    b[b <= 0] = np.nan
    la, lb = np.log2(a), np.log2(b)

    miss_a = np.mean(np.isnan(la), axis=1)
    miss_b = np.mean(np.isnan(lb), axis=1)
    keep = (miss_a <= missing_rate) & (miss_b <= missing_rate)
    filtered_missing = int((~keep).sum())
    la, lb = la[keep], lb[keep]
    dfk = df[keep].reset_index(drop=True)

    if len(dfk) == 0:
        return {"ok": False, "error": "NO_VALID_PROTEINS", "filtered_missing": filtered_missing}

    log2fc = np.nanmean(la, axis=1) - np.nanmean(lb, axis=1)
    pvals = np.array([welch_ttest_p(la[i], lb[i]) for i in range(len(log2fc))])
    fdr = bh_fdr(pvals)
    up = (log2fc >= math.log2(fc)) & (pvals <= p_thr) & (fdr <= fdr_thr)
    down = (log2fc <= -math.log2(fc)) & (pvals <= p_thr) & (fdr <= fdr_thr)
    regulated = np.where(up, "Up", np.where(down, "Down", "None"))

    order = np.lexsort((pvals, -np.abs(log2fc)))
    results = []
    for i in order[:50]:
        row = {"protein": str(dfk.iloc[i, 0]), "log2fc": round(float(log2fc[i]), 3),
               "p_value": float(pvals[i]), "fdr": float(fdr[i]), "regulated": str(regulated[i])}
        results.append(row)

    return {
        "ok": True,
        "n_input": int(len(df)),
        "n_tested": int(keep.sum()),
        "filtered_missing": filtered_missing,
        "group_a": {"name": group_a, "reps": reps_a},
        "group_b": {"name": group_b, "reps": reps_b},
        "fc": fc,
        "p_thr": p_thr,
        "fdr_thr": fdr_thr,
        "up": int(up.sum()),
        "down": int(down.sum()),
        "results": results[:20],
    }
