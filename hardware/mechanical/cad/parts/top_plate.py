from core.deck import loops_at, make_deck
from core.finish import PETG
from core.layout import BATTERY_Y, POSTS, TOP_BOARDS, deck_outline
from core.mesh_builder import slot


def build():
    strap = [slot(32, 3.2, (0, BATTERY_Y + d)) for d in (-22.5, 22.5)]
    return [make_deck("PETG top deck / strap slots", PETG, deck_outline(), strap, strap,
                      through=loops_at(POSTS, 1.65), bosses=TOP_BOARDS)]
