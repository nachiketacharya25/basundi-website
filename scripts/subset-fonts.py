"""Build the self-hosted web fonts in app/fonts/ — one small file per face.

Why: Google's stock subsets put ₹ in "latin-ext", so every price pulled in ~100KB of extra font.
These subsets include ₹ and nothing the site doesn't need.

Usage:
  python3 -m pip install fonttools brotli
  python3 scripts/subset-fonts.py <folder with the source TTFs>

Sources (SIL Open Font License), from github.com/google/fonts:
  ofl/inter/Inter[opsz,wght].ttf
  ofl/rasa/Rasa[wght].ttf  (Gujarati + Latin serif by Rosetta)
"""

import pathlib
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

SRC = pathlib.Path(sys.argv[1])
OUT = pathlib.Path(__file__).resolve().parent.parent / "app" / "fonts"

# Basic Latin plus the symbols the copy uses (nbsp © ® ° · × – — ‘ ’ “ ” • … ₹ ™).
# Anything else falls back to a metric-matched system font, so add ranges here before using new symbols.
LATIN = "U+0020-007E,U+00A0,U+00A9,U+00AE,U+00B0,U+00B7,U+00D7,U+2013-2014,U+2018-2019,U+201C-201D,U+2022,U+2026,U+20B9,U+2122"
# The full Gujarati block (so any Gujarati copy edit still renders), plus spacing and punctuation
GUJARATI = "U+0020-007E,U+00A0,U+0964-0965,U+0A80-0AFF,U+200C-200D,U+2013-2014,U+2018-201D,U+20B9,U+25CC"


def build(src, out, unicodes, axes=None, all_features=False, subset_first=False):
    font = TTFont(SRC / src)
    if axes and not subset_first:
        font = instantiateVariableFont(font, axes)
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.hinting = False
    if all_features:
        opts.layout_features = ["*"]  # Gujarati conjuncts need the full shaping set
    subsetter = subset.Subsetter(opts)
    subsetter.populate(unicodes=subset.parse_unicodes(unicodes))
    subsetter.subset(font)
    if axes and subset_first:  # Rasa's Gujarati gvar trips the instancer unless the font is subset first
        font = instantiateVariableFont(font, axes)
    font.flavor = "woff2"
    font.save(OUT / out)
    print(f"{out:28} {(OUT / out).stat().st_size / 1024:6.1f} KB")


build("Inter[opsz,wght].ttf", "inter.woff2", LATIN, {"opsz": 14, "wght": (400, 600)})
build("Rasa[wght].ttf", "rasa.woff2", LATIN, {"wght": (400, 600)})
# Gujarati half of Rasa: its own file, fetched only when Gujarati text is laid out.
# It carries only the Gujarati characters the site's source actually uses (conjuncts follow via the
# shaping closure), so RE-RUN THIS SCRIPT after adding new Gujarati copy.
ROOT = OUT.parent.parent
used = {c for d in ("app", "components", "content", "lib") for f in (ROOT / d).rglob("*")
        if f.suffix in (".ts", ".tsx", ".json") for c in f.read_text(encoding="utf-8") if "\u0a80" <= c <= "\u0aff"}
GU_USED = ",".join(f"U+{ord(c):04X}" for c in sorted(used)) + ",U+0020,U+00A0,U+0964-0965,U+200C-200D,U+25CC,U+0AE6-0AEF"
build("Rasa[wght].ttf", "rasa-gu.woff2", GU_USED, {"wght": 500}, all_features=True, subset_first=True)  # one static weight: half the bytes of the variable range
