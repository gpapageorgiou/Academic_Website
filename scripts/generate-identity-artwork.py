"""Reproduce the approved banner SVGs and the three homepage artwork previews."""

import re
from pathlib import Path
from statistics import linear_regression


ROOT = Path(__file__).resolve().parents[1]
IDENTITY = ROOT / 'assets/card/preview/identity'
BANNERS = IDENTITY / 'banners'
HOME = IDENTITY / 'home'
RELEASE_HOME = ROOT / 'assets/card/home-artwork'
ORIGINAL = HOME / 'original-folded-surface.svg'
CIRCLE = re.compile(r'<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)" fill="(#[A-F0-9]+)" opacity="([\d.]+)"/>')


def point_markup(x, y, radius, colour, opacity):
    return f'<circle cx="{x}" cy="{y}" r="{radius}" fill="{colour}" opacity="{opacity}"/>'


def read_banner(name, multiplier):
    source = (BANNERS / f'{name}.svg').read_text(encoding='utf-8')

    def adjust(point):
        x, y, radius, colour, opacity = point.groups()
        return point_markup(x, y, radius, colour, f'{min(1, float(opacity) * multiplier):.4f}')

    approved, count = CIRCLE.subn(adjust, source)
    assert count == 356
    return approved


def mix_colour(original, reference, reference_weight):
    channels = zip(bytes.fromhex(original[1:]), bytes.fromhex(reference[1:]))
    rgb = bytes(round(base + (target - base) * reference_weight) for base, target in channels)
    return '#' + rgb.hex().upper()


def generate_home(original, ivory, charcoal):
    assert len(original) == len(ivory) == len(charcoal) == 356
    ix, ox = [float(p[0]) for p in ivory], [float(p[0]) for p in original]
    iy, oy = [float(p[1]) for p in ivory], [float(p[1]) for p in original]
    sx, tx = linear_regression(ix, ox)
    sy, ty = linear_regression(iy, oy)
    assert max(abs(p - (sx*q + tx)) for p, q in zip(ox, ix)) < .02
    assert max(abs(p - (sy*q + ty)) for p, q in zip(oy, iy)) < .02
    for variant, width in [('a', 540), ('b', 835), ('c', 1041)]:
        output = HOME if variant == 'c' else RELEASE_HOME
        output.mkdir(parents=True, exist_ok=True)
        for theme in ('light', 'dark'):
            markup = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 35 {width} 400">']
            for existing, expanded, dark in zip(original, ivory, charcoal):
                x, y, radius, colour, opacity = existing
                assert expanded[:3] == dark[:3]
                if variant != 'a':
                    # Reproject the expanded master's centres into a wider viewBox.
                    # Keep each original circular radius at the same rendered height.
                    x = f'{(sx * float(expanded[0]) + tx) * width / 540:.2f}'
                    y = f'{sy * float(expanded[1]) + ty:.2f}'
                if theme == 'light':
                    alpha = min(1, min(1, float(opacity) * 1.32) * 1.10)
                else:
                    colour = mix_colour(colour, dark[3], 0.22)
                    alpha = min(1, float(opacity) * 1.40)
                markup.append(f'  {point_markup(x, y, radius, colour, f"{alpha:.4f}")}')
            markup.append('</svg>')
            (output / f'{variant}-{theme}.svg').write_text('\n'.join(markup) + '\n', encoding='utf-8')


if __name__ == '__main__':
    ivory = read_banner('ivory-expanded', 1.10)
    charcoal = read_banner('charcoal-expanded', 1.40)
    (BANNERS / 'linkedin-banner-ivory-expanded-110.svg').write_text(ivory, encoding='utf-8')
    (BANNERS / 'linkedin-banner-charcoal-expanded-140.svg').write_text(charcoal, encoding='utf-8')
    generate_home(CIRCLE.findall(ORIGINAL.read_text(encoding='utf-8')), CIRCLE.findall(ivory), CIRCLE.findall(charcoal))
