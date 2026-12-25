import re
import os

files = [
    'js/data.js',
    'js/audio.js',
    'js/sprites.js',
    'js/world.js',
    'js/battle.js',
    'js/evolution.js',
    'js/menu.js',
    'js/game.js'
]

bundled_parts = []
for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    lines = content.splitlines()
    processed_lines = []
    for line in lines:
        if line.strip().startswith('import '):
            continue
        if line.startswith('export '):
            line = line[len('export '):]
        processed_lines.append(line)
    
    file_banner = f"// --- FILE: {filepath} ---"
    bundled_parts.append(file_banner + "\n" + "\n".join(processed_lines))

bundle_content = "\n\n".join(bundled_parts) + "\n"

with open('bundle.js', 'w', encoding='utf-8', newline='\n') as f:
    f.write(bundle_content)
print(f"Generated bundle.js ({len(bundle_content)} bytes)")

# Update index.html
with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Sync style.css into <style>...</style> block
with open('style.css', 'r', encoding='utf-8') as f:
    css_content = f.read()
style_start = html.find('<style>\n')
if style_start == -1:
    style_start = html.find('<style>\r\n')
style_end = html.find('\n    </style>')
if style_end == -1:
    style_end = html.find('\r\n    </style>')
if style_start != -1 and style_end != -1:
    tag_len = len('<style>\n') if html[style_start:style_start+8] == '<style>\n' else len('<style>\r\n')
    html = html[:style_start + tag_len] + css_content + html[style_end:]
    print(f"Synced style.css ({len(css_content)} bytes) into index.html")

# Replace inlined script between <script>\n// --- FILE: js/data.js --- and </script>\n\n    <!-- UI & Event Handlers -->
start_marker = "    <!-- Inlined Game Engine (Zero CORS, 100% Self-Contained, Works directly on file:// and http://) -->\n    <script>\n"
if start_marker not in html:
    # Try with CRLF
    start_marker = "    <!-- Inlined Game Engine (Zero CORS, 100% Self-Contained, Works directly on file:// and http://) -->\r\n    <script>\r\n"

end_marker = "\n    </script>\n\n    <!-- UI & Event Handlers -->"
if end_marker not in html:
    end_marker = "\r\n    </script>\r\n\r\n    <!-- UI & Event Handlers -->"

start_idx = html.find(start_marker)
end_idx = html.find(end_marker)

if start_idx == -1 or end_idx == -1:
    print(f"ERROR: markers not found! start_idx={start_idx}, end_idx={end_idx}")
else:
    new_html = html[:start_idx + len(start_marker)] + bundle_content + html[end_idx:]
    
    # Also update UI handlers for sound in new_html
    old_audio_pattern = re.compile(
        r"// Audio Mute toggle button[\s\S]*?muteBtn\.addEventListener\('click'[\s\S]*?\}\);\s*// Key M shortcut for audio[\s\S]*?window\.addEventListener\('keydown'[\s\S]*?\}\);",
        re.MULTILINE
    )
    
    new_audio_snippet = """// Audio Mute toggle button
        const muteBtn = document.getElementById('btn-mute');
        function handleToggleMute() {
            const s = window.sound || (window.game && window.game.sound);
            if (s) {
                s.ensureContext();
                const isMuted = s.toggleMute();
                if (muteBtn) {
                    muteBtn.textContent = isMuted ? '🔇 Audio: OFF' : '🔊 Audio: ON';
                }
            }
        }
        if (muteBtn) {
            muteBtn.addEventListener('click', handleToggleMute);
        }

        // Key M shortcut for audio
        window.addEventListener('keydown', (e) => {
            if (e.code === 'KeyM' || e.key === 'm' || e.key === 'M') {
                handleToggleMute();
            }
        });"""

    new_html = old_audio_pattern.sub(new_audio_snippet, new_html)

    # Also update triggerStart sound check
    new_html = new_html.replace(
        "if (window.sound) {\n                window.sound.ensureContext();\n            }",
        "const s = window.sound || (window.game && window.game.sound);\n            if (s) s.ensureContext();"
    )
    new_html = new_html.replace(
        "if (window.sound) {\r\n                window.sound.ensureContext();\r\n            }",
        "const s = window.sound || (window.game && window.game.sound);\r\n            if (s) s.ensureContext();"
    )

    with open('index.html', 'w', encoding='utf-8', newline='\n') as f:
        f.write(new_html)
    print(f"Updated index.html ({len(new_html)} bytes)")
