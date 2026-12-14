from core.deck import loops_at, make_deck
from core.finish import PETG
from core.layout import BRACKET_HOLES, CASTER_HOLES, CASTER_Y, IR_MOUNTS, IR_ORIGIN_Y, POSTS
from core.layout import battery_window, deck_outline
from core.mesh_builder import circle, rect


def build():
    optical_center = (0, IR_ORIGIN_Y + 9.0)
    optical_bottom = rect(93, 17.7, optical_center, radius=2.2)
    optical_top = rect(88.5, 15.7, optical_center, radius=1.8)
    pocket = (rect(48.5, 30, (0, CASTER_Y), radius=8),
              circle(14, (0, CASTER_Y), n=72), loops_at(CASTER_HOLES, 1.65))
    return [make_deck("PETG bottom deck / flared optical aperture", PETG, deck_outline(),
                      [battery_window(), optical_bottom], [battery_window(), optical_top],
                      bosses=(*POSTS, *IR_MOUNTS), underside_bosses=BRACKET_HOLES, pocket=pocket)]
