import os

base_dir = r"d:\AI_AGENTS\oracle_agent\alkadasisoft-portfolio"
html_path = os.path.join(base_dir, "index.html")
css_path = os.path.join(base_dir, "style.css")
js_path = os.path.join(base_dir, "script.js")
out_path = os.path.join(base_dir, "standalone_wix_embed.html")

with open(html_path, "r", encoding="utf-8") as f:
    html_content = f.read()

with open(css_path, "r", encoding="utf-8") as f:
    css_content = f.read()

with open(js_path, "r", encoding="utf-8") as f:
    js_content = f.read()

# Inline CSS
html_content = html_content.replace(
    '<link rel="stylesheet" href="style.css">',
    f"<style>\n{css_content}\n</style>"
)

# Inline JS
html_content = html_content.replace(
    '<script src="script.js"></script>',
    f"<script>\n{js_content}\n</script>"
)

with open(out_path, "w", encoding="utf-8") as f:
    f.write(html_content)

print(f"Created {out_path}, size: {len(html_content)} characters")
