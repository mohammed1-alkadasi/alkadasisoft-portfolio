import base64
import os

base_dir = r"d:\AI_AGENTS\oracle_agent\alkadasisoft-portfolio"
html_path = os.path.join(base_dir, "index.html")
css_path = os.path.join(base_dir, "style.css")
js_path = os.path.join(base_dir, "script.js")
logo_jpg_path = os.path.join(base_dir, "logo.jpg")
out_path = os.path.join(base_dir, "standalone_wix_embed.html")

with open(html_path, "r", encoding="utf-8") as f:
    html_content = f.read()

with open(css_path, "r", encoding="utf-8") as f:
    css_content = f.read()

with open(js_path, "r", encoding="utf-8") as f:
    js_content = f.read()

# Inline Logo Data URI for 100% standalone Wix embed
if os.path.exists(logo_jpg_path):
    with open(logo_jpg_path, "rb") as f:
        logo_b64 = base64.b64encode(f.read()).decode("ascii")
    logo_data_uri = f"data:image/jpeg;base64,{logo_b64}"
    html_content = html_content.replace('src="logo.jpg"', f'src="{logo_data_uri}"')
    html_content = html_content.replace('href="logo.png"', f'href="{logo_data_uri}"')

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
