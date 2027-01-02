#!/usr/bin/env python3
"""核对实验的运行器。

  python labs/run.py --mysql    运行全部 .lab，写入 source/labs94.json
  python labs/run.py c rust     只重跑这几个文件，其余结果保留
  python labs/run.py --check --mysql    在隔离环境复跑全部并与记录比较，不写文件

.lab 格式：
  === 课号[,课号] 标题
  ? 先问的问题
  % 运行方式（可省略）
  程序正文
  ! 看到输出之后的解释
输出只来自实际运行。地址、耗时、临时目录会换成占位符，便于复查。
"""
import json, os, re, subprocess, sys, tempfile, time, pathlib, datetime, uuid
from contextlib import contextmanager, nullcontext
ROOT = pathlib.Path(__file__).resolve().parent
OUT = ROOT.parent / "source" / "labs94.json"
NODE = os.environ.get("NODE", "node")
TSC = os.environ.get("TSC", "")
KIND = {
    "c": ("main.c", "gcc -std=c17 -Wall -Wextra main.c -o a.out -lm && ./a.out"),
    "cpp": ("main.cpp", "g++ -std=c++20 -Wall -Wextra main.cpp -o a.out && ./a.out"),
    "python": ("main.py", "python3 main.py"),
    "js": ("main.mjs", "node main.mjs"),
    "ts": ("main.ts", "tsc --noEmit --strict --target es2022 --module es2022 --lib es2022 main.ts"),
    "rust": ("main.rs", "rustc --edition 2021 main.rs -o a.out && ./a.out"),
    "java": ("Main.java", "java Main.java"),
    "sh": ("main.sh", "bash main.sh"),
    "mysql": ("main.sql", "mysql -t -f --show-warnings lab < main.sql"),
}
VERSION = {
    "c": ["gcc", "-dumpfullversion"], "cpp": ["g++", "-dumpfullversion"], "python": ["python3", "-V"], "js": [NODE, "-v"],
    "rust": ["rustc", "-V"], "java": ["java", "-version"], "sh": ["bash", "--version"], "mysql": ["mysqld", "--version"],
}
NAME = {"c": "GCC", "cpp": "G++", "python": "", "js": "Node.js", "rust": "", "java": "", "sh": "", "mysql": "", "ts": "TypeScript"}

def version(kind):
    if kind == "ts":
        r = subprocess.run([NODE, TSC, "-v"], capture_output=True, text=True).stdout
        return "TypeScript " + r.split()[-1]
    r = subprocess.run(VERSION[kind], capture_output=True, text=True)
    s = (r.stdout or r.stderr).splitlines()[0]
    n = re.search(r"\d+(\.\d+)+", s).group(0)
    return {"c": "GCC ", "cpp": "G++ ", "python": "Python ", "js": "Node.js ", "rust": "rustc ", "java": "OpenJDK ", "sh": "Bash ", "mysql": "MySQL "}[kind] + n

def parse(path):
    kind0 = {"db": "mysql", "linux": "sh"}.get(path.stem, path.stem)
    labs, cur = [], None
    for raw in path.read_text(encoding="utf-8").splitlines():
        if raw.startswith("=== "):
            ids, title = raw[4:].split(" ", 1)
            cur = dict(at=ids.split(","), title=title, kind=kind0, cmd="", q="", code=[], why="", vary=False)
            labs.append(cur)
        elif cur is None or raw.startswith("//@"):
            continue
        elif raw.startswith("? "):
            cur["q"] = raw[2:]
        elif raw.startswith("% "):
            key, _, val = raw[2:].partition(" ")
            if key == "kind": cur["kind"] = val
            elif key == "run": cur["cmd"] = val
            elif key == "vary": cur["vary"] = True
        elif raw.startswith("! "):
            cur["why"] += raw[2:]
        else:
            cur["code"].append(raw)
    for l in labs:
        l["code"] = "\n".join(l["code"]).strip("\n")
        if not (l["q"] and l["code"] and l["why"]): raise SystemExit(f"{path.name} {l['at']} 缺字段")
    return labs

def tidy(s, d):
    s = s.replace(str(d) + "/", "").replace(str(d), ".")
    s = re.sub(r"0x[0-9a-f]{6,}", "0x…", s)
    s = re.sub(r"==\d+==", "==PID==", s)
    s = re.sub(r"\x1b\[[0-9;]*m", "", s)
    return s.rstrip()

@contextmanager
def mysql_sandbox(cmd):
    """Own only the schema created by this run. Never reuse an existing database."""
    schema = "vcsdn_lab_" + uuid.uuid4().hex
    # The concurrent example has both "mysql lab" and "lab.s".
    isolated = re.sub(r"\blab\b", schema, cmd)
    if isolated == cmd:
        raise ValueError("实验命令缺少临时库名占位符 lab")
    subprocess.run(["mysql", "-e", f"CREATE DATABASE {schema}"], check=True, timeout=30)
    try:
        yield isolated, schema
    finally:
        subprocess.run(["mysql", "-e", f"DROP DATABASE {schema}"], check=True, timeout=30)

def run(l):
    name, cmd = KIND[l["kind"]]
    cmd = l["cmd"] or cmd
    with tempfile.TemporaryDirectory() as d:
        (pathlib.Path(d) / name).write_text(l["code"] + "\n", encoding="utf-8")
        sh = cmd
        if l["kind"] == "ts" or "tsc " in cmd:
            sh = f'tsc(){{ "{NODE}" "{TSC}" "$@"; }}; ' + cmd
        if l["kind"] == "sh" and "tsc " in l["code"]:
            sh = f'tsc(){{ "{NODE}" "{TSC}" "$@"; }}; export -f tsc; ' + cmd
        env = {**os.environ, "LC_ALL": "C.UTF-8", "PYTHONHASHSEED": "0", "HOME": d if l["kind"] != "mysql" else os.environ["HOME"], "NO_COLOR": "1", "TZ": "UTC", "PYTHONDONTWRITEBYTECODE": "1"}
        context = mysql_sandbox(sh) if l["kind"] == "mysql" else nullcontext((sh, None))
        with context as (actual, schema):
            r = subprocess.run(["bash", "-c", actual], cwd=d, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, timeout=90, env=env)
        text = tidy(r.stdout.decode("utf-8", "replace"), d)
        if schema:
            # Align padded CLI tables and diagnostic labels with the original capture.
            text = text.replace(schema, "lab")
    lines = text.split("\n")
    if len(lines) > 34: lines = lines[:33] + [f"……（其余 {len(lines) - 33} 行见本机运行）"]
    return dict(out="\n".join(x[:260] for x in lines), exit=r.returncode), cmd

def main():
    check = "--check" in sys.argv
    only = [a for a in sys.argv[1:] if not a.startswith("--")]
    if (not only or "db" in only) and "--mysql" not in sys.argv:
        raise SystemExit("数据库实验仅在隔离的测试实例中运行。确认 mysql 指向该实例后加 --mysql，或单选其他方向。")
    old = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() else {"labs": {}}
    res = {} if not only and not check else dict(old["labs"])
    ver, bad, n = {}, [], 0
    for f in sorted(ROOT.glob("*.lab")):
        if only and f.stem not in only: continue
        if only and not check:
            for k in [k for k, v in res.items() if v["file"] == f.name]: del res[k]
        for l in parse(f):
            if l["kind"] == "mysql" and "--mysql" not in sys.argv:
                raise SystemExit("MySQL 实验需要 --mysql。")
            if l["kind"] not in ver:
                ver[l["kind"]] = version(l["kind"])
            got, cmd = run(l); n += 1
            for at in l["at"]:
                if check:
                    was = old["labs"].get(at)
                    if not was or was["exit"] != got["exit"] or (not l["vary"] and was["out"] != got["out"]): bad.append(at)
                    continue
                if at in res: raise SystemExit("重复课号 " + at)
                res[at] = dict(title=l["title"], lang=l["kind"], q=l["q"], code=l["code"], cmd=cmd, why=l["why"], engine=ver[l["kind"]], file=f.name, **got, **({"vary": True} if l["vary"] else {}))
    if check:
        print(f"复跑 {n} 个实验，{len(bad)} 个与记录不同", *bad); sys.exit(bool(bad))
    OUT.write_text(json.dumps({"ranAt": datetime.date.today().isoformat() if not os.environ.get("LAB_DATE") else os.environ["LAB_DATE"], "labs": res}, ensure_ascii=False, indent=0), encoding="utf-8")
    print(f"运行 {n} 个，共记录 {len(res)} 个课位")
if __name__ == "__main__":
    main()
