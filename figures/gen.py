#!/usr/bin/env python3
"""Parametric SVG -> PNG figure generator (a reference base, not project content).

Diagrams are built as parametric SVG (helper functions, not hand-drawing), rendered
to PNG at 2x via PyMuPDF. Reproducible (re-run = identical output), maintainable
(change a palette constant, regenerate everything), and version-controllable.

This is the STATIC path. The live path is animated SVG scenes in app/src/scenes/.
Both share one palette and one shape vocabulary; see design/diagrams.md. Use this
when you need a fixed image asset (a still, a thumbnail, a slide).

Ships with ONE neutral demo figure that exercises every helper. Copy it as a
starting point for your own. Palette mirrors the --ssp-fig-* design tokens
(design/tokens.css); keep them in sync.

Run:  python figures/gen.py            (writes assets/images/fig-*.png)
Deps: pip install pymupdf
"""
import os

OUT = os.path.join(os.path.dirname(__file__), "..", "assets", "images")

# Palette — mirrors --ssp-fig-* in design/tokens.css.
GROUND = "#0B0B0C"; CARD = "#1C1917"; STROKE = "#44403C"; HAIR = "#292524"
BONE = "#FAFAF9"; ASH = "#A8A29E"; AMBER = "#B45309"; ADEEP = "#92400E"
SOFT = "#2A1C0E"; CREAM = "#FDE9C8"; SOFTTXT = "#FBBF24"
FONT = "Inter, 'Helvetica Neue', Arial, sans-serif"


# ── primitives ───────────────────────────────────────────────────────────────
def H(w, h):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" font-family="{FONT}">'


def ground(w, h):
    return f'<rect width="{w}" height="{h}" fill="{GROUND}"/>'


def defs():
    """Two arrow markers: #a neutral (ash), #am accent (amber)."""
    return ('<defs><marker id="a" markerWidth="11" markerHeight="11" refX="8" refY="5" orient="auto">'
            f'<path d="M0 0 L10 5 L0 10 z" fill="{ASH}"/></marker>'
            '<marker id="am" markerWidth="11" markerHeight="11" refX="8" refY="5" orient="auto">'
            f'<path d="M0 0 L10 5 L0 10 z" fill="{AMBER}"/></marker></defs>')


def box(x, y, w, h, fill=CARD, stroke=STROKE, rx=14, dash=None, sw=2):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{d}/>'


def t(x, y, s, fill=BONE, size=22, w=700, anchor="middle"):
    return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="{anchor}">{s}</text>'


def arrow(x1, y1, x2, y2, accent=True, sw=2.5):
    color = AMBER if accent else ASH
    mk = "am" if accent else "a"
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{sw}" marker-end="url(#{mk})"/>'


def lock(cx, cy, s, body, sh):
    """Parametric padlock — shackle path + body rect, scaled by s. Marks signed/sealed."""
    bw, bh = 40 * s, 30 * s
    bx, by = cx - bw / 2, cy - bh / 2 + 4 * s
    return (f'<path d="M{cx - 12 * s} {by} v{-8 * s} a{12 * s} {12 * s} 0 0 1 {24 * s} 0 v{8 * s}" '
            f'fill="none" stroke="{sh}" stroke-width="{4.5 * s}"/>'
            f'<rect x="{bx}" y="{by}" width="{bw}" height="{bh}" rx="{5 * s}" fill="{body}"/>')


def save(name, svg):
    import fitz
    os.makedirs(OUT, exist_ok=True)
    pdf = fitz.open(stream=svg.encode(), filetype="svg").convert_to_pdf()
    pix = fitz.open("pdf", pdf)[0].get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
    path = os.path.join(OUT, f"{name}.png")
    pix.save(path)
    print(f"OK {name}.png {pix.width}x{pix.height}")


# ── figures ───────────────────────────────────────────────────────────────────
def f_demo():
    """Neutral reference figure — exercises every helper (enclave, boxes, an accent
    box, both arrow kinds, a lock, text). Copy this as the starting point for a real
    figure, staying in the vocabulary in design/diagrams.md."""
    w, h = 1000, 340
    s = [H(w, h), ground(w, h), defs()]
    # enclave (a trust boundary)
    s += [box(40, 40, 920, 260, fill=GROUND, stroke=HAIR, rx=20, dash="8 8")]
    s += [t(500, 76, "boundary", ASH, 16, 600)]
    # three nodes: source -> process -> (accent) result
    s += [box(90, 140, 200, 100, fill=CARD, stroke=STROKE)]
    s += [t(190, 188, "Source", BONE, 24, 800), t(190, 216, "input", ASH, 14, 600)]
    s += [box(400, 140, 200, 100, fill=CARD, stroke=STROKE)]
    s += [t(500, 188, "Process", BONE, 24, 800), t(500, 216, "transform", ASH, 14, 600)]
    s += [box(710, 140, 200, 100, fill=AMBER, stroke=ADEEP)]
    s += [lock(748, 172, 0.55, CREAM, ADEEP)]
    s += [t(810, 188, "Result", BONE, 24, 800), t(810, 216, "signed", CREAM, 14, 600)]
    # arrows: neutral flow, then the load-bearing edge in amber
    s += [arrow(290, 190, 400, 190, accent=False)]
    s += [arrow(600, 190, 710, 190)]
    s += ["</svg>"]
    return "".join(s)


FIGURES = [("fig-demo", f_demo)]

if __name__ == "__main__":
    for name, fn in FIGURES:
        save(name, fn())
