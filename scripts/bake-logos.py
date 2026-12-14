"""把产品 logo 烘焙成统一的圆角贴片（public/logos/*-logo.png）。

为什么需要：源图标（如看财新的 icon.png）自带透明外边和抗锯齿圆角，
直接放进带底色的方块里会露出一圈浅色缝隙。这里统一处理成
「不透明底板 + 圆角蒙版 + 裁掉透明边 + 铺满」的成品，页面上直接
rounded-2xl + object-cover，物理上不会再漏边。

用法：
    python scripts/bake-logos.py

新增产品：在 SRC 里加一条 (源文件, 底板颜色)，重跑即可。
底板颜色一般取该 logo 的主色或卡片底色（目前看财新/OpenHam/账账包用墨色，recall 用白）。
"""

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "logos"

SIZE = 512          # 输出边长（@3x 也够）
RADIUS = 128        # 圆角半径 ≈ 25%，和页面 rounded-2xl 观感一致

INK = (26, 20, 36, 255)      # --color-ink
WHITE = (255, 255, 255, 255)

SRC = {
    # 名称: (源文件, 底板颜色)
    "caixin": (ROOT / "public" / "app" / "caixin" / "icon.png", INK),
    "recall": (ROOT / "public" / "app" / "recall" / "icon.png", WHITE),
    "openham": (OUT / "openham-source.png", INK),
}


def bake(name: str, src: Path, backdrop: tuple[int, int, int, int]) -> None:
    im = Image.open(src).convert("RGBA")
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)

    w, h = im.size
    scale = SIZE / max(w, h)
    im = im.resize((max(1, int(w * scale)), max(1, int(h * scale))), Image.LANCZOS)

    canvas = Image.new("RGBA", (SIZE, SIZE), backdrop)
    canvas.paste(im, ((SIZE - im.width) // 2, (SIZE - im.height) // 2), im)

    # 4x 超采样画圆角蒙版，边缘更平滑
    ss = 4
    mask = Image.new("L", (SIZE * ss, SIZE * ss), 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        [0, 0, SIZE * ss - 1, SIZE * ss - 1], radius=RADIUS * ss, fill=255
    )
    mask = mask.resize((SIZE, SIZE), Image.LANCZOS)

    out = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    out.paste(canvas, (0, 0), mask)

    dst = OUT / f"{name}-logo.png"
    out.save(dst, optimize=True)
    print(f"  {dst.name}  {dst.stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (src, backdrop) in SRC.items():
        if not src.exists():
            print(f"  跳过 {name}：源文件不存在 {src}")
            continue
        bake(name, src, backdrop)
