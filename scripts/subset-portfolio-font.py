"""Rebuild the preloaded Latin font from the bundled OFL original."""

from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

fonts = Path(__file__).resolve().parents[1] / "app" / "fonts"
font = TTFont(fonts / "iAWriterMonoS-Regular.woff2", recalcTimestamp=False, recalcBBoxes=False)
options = subset.Options()
options.layout_features = ["*"]
options.name_IDs = ["*"]
options.name_legacy = True
# Keep the original glyph IDs, names and bounds for identical rasterization.
options.retain_gids = True
options.glyph_names = True
subsetter = subset.Subsetter(options=options)
subsetter.populate(unicodes=subset.parse_unicodes("0000-00FF,0300-036F,2000-206F,2190-21FF,2B00-2BFF"))
subsetter.subset(font)

# The source reserves its family name. Keep the attribution and rename the subset.
names = {
    1: "Portfolio Mono",
    3: "PortfolioMono-Regular-2.000",
    4: "Portfolio Mono Regular",
    6: "PortfolioMono-Regular",
}
for record in font["name"].names:
    if record.nameID in names:
        record.string = names[record.nameID].encode(record.getEncoding())
font.save(fonts / "portfolio-mono-latin.woff2")
