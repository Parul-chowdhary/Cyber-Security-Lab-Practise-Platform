from pathlib import Path
r=Path(__file__).resolve().parents[1];ext={".py",".html",".css",".js",".md",".yml",".yaml"};files=[p for p in r.rglob("*") if p.is_file() and p.suffix in ext and "staticfiles" not in p.parts];print(f"Counted source/documentation lines: {sum(len(p.read_text(errors='ignore').splitlines()) for p in files):,}");print(f"Files counted: {len(files)}")
