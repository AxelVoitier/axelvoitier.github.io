"""Generate a static site from the project catalogue, using Python 3.11+."""
from pathlib import Path
import shutil
import tomllib
from html import escape
from string import Template

root = Path(__file__).resolve().parent
config = tomllib.loads((root / "projects.toml").read_text())
output = root / "dist"
output.mkdir(exist_ok=True)
shutil.copytree(root / "assets", output / "assets", dirs_exist_ok=True)
layouts = {"atlas", "index", "shelf"}
if config["layout"] not in layouts:
    raise ValueError("Unknown layout")
filters = config.get("filters", "buttons")
if filters not in {"buttons", "dots"}:
    raise ValueError("Unknown filters style")
def link_icon(name):
    svg = (root / "assets" / "icons" / f"{name}.svg").read_text().strip()
    return svg.replace("<svg ", '<svg aria-hidden="true" focusable="false" width="16" height="16" ', 1)


book = link_icon("book-open")
fork = link_icon("git-fork")
copy = link_icon("copy") + link_icon("check")
kinds = list(dict.fromkeys(project["kind"] for project in config["projects"]))
entries = []
for project in config["projects"]:
    if not (root / project["logo"]).is_file():
        raise ValueError(f"Missing logo for {project['name']}")
    p = {key: escape(value, quote=True) for key, value in project.items()}
    p["cat"] = kinds.index(project["kind"]) % 4
    p["search"] = " ".join(p[key] for key in ("name", "kind", "description")).lower()
    cmd = Template('<div class="install"><code>$install</code><button type="button" class="copy-cmd" hidden aria-label="Copy install command for $name" title="Copy install command">$copy</button></div>').substitute(p, copy=copy) if p.get("install") else ""
    p["cls"] = ' class="has-cmd"' if cmd else ""
    entries.append(Template("""
<article$cls data-kind="$kind" data-cat="$cat" data-search="$search"><img src="$logo" width="48" height="48" alt="">
<div class="copy"><span class="kind">$kind</span><h2><a href="$url">$name</a></h2>
<p>$description</p></div><div class="links"><a class="icon-link" href="$url" aria-label="$name documentation">$book<span>Documentation</span></a>
<a class="icon-link" href="$source" aria-label="$name source code">$fork<span>Source code</span></a>$cmd</div></article>""").substitute(p, book=book, fork=fork, cmd=cmd))
chips = "".join(
    f'<button type="button" aria-pressed="false" data-kind="{escape(kind, quote=True)}" data-cat="{i % 4}">{escape(kind)}</button>'
    for i, kind in enumerate(kinds))
group = f'<div class="filter" role="group" aria-label="Filter by category">{chips}</div>' if len(kinds) > 1 else ""
tools = f'<div class="tools" hidden>{group}<div class="search">{link_icon("search")}<input type="search" aria-label="Search projects" placeholder="Search projects" autocomplete="off"></div></div>'
empty = '<p class="empty" role="status" hidden>No project matches. <button type="button" class="clear">Clear filters</button></p>'
hero = root / "assets" / "hero.svg"
art = hero.read_text().strip().replace("<svg ", '<svg class="art" aria-hidden="true" focusable="false" ', 1) if hero.is_file() else ""
site_title = config["site_title"]
template = Template((root / "template.html").read_text())
(output / "index.html").write_text(template.substitute(
    fork=fork, layout=config["layout"], filters=filters, title=escape(config["title"]), intro=escape(config["intro"]),
    site_title=escape(site_title), monogram=escape("".join(w[0] for w in site_title.split()[:2]).lower()),
    tools=tools, empty=empty, art=art, entries="".join(entries), count=len(entries)))
(output / ".nojekyll").touch()
