from datetime import date
import pytest
from app.domain.irac import InstalmentBalance as I, IracClass as C, classify_day_end as classify


def d(value):
    return date.fromisoformat(value)


@pytest.mark.parametrize('day,dpd,cls', [
    ('2026-03-31',1,C.SMA0), ('2026-04-29',30,C.SMA0),
    ('2026-04-30',31,C.SMA1), ('2026-05-29',60,C.SMA1),
    ('2026-05-30',61,C.SMA2), ('2026-06-28',90,C.SMA2),
    ('2026-06-29',91,C.SUBSTANDARD),
])
def test_spec_vectors(day, dpd, cls):
    r = classify([I(d('2026-03-31'), 800000, 200000)], d(day))
    assert (r.overdue_days, r.current_class) == (dpd, cls)


def test_partial_oldest_and_newer_payment():
    r = classify([I(d('2026-03-31'), 800000, 200000, 800000, 100000),
                  I(d('2026-04-30'), 800000, 200000, 800000, 200000)], d('2026-06-29'))
    assert (r.current_class,r.overdue_days,r.arrears_paise)==(C.SUBSTANDARD,91,100000)


def test_npa_stays_when_newer_arrears_remain():
    r = classify([I(d('2026-03-31'), 800, 200, 800, 200),
                  I(d('2026-06-25'), 800, 200)], d('2026-06-29'), previous_class=C.SUBSTANDARD)
    assert r.current_class == C.SUBSTANDARD and r.overdue_days == 5


def test_npa_upgrade_after_all_arrears_cleared():
    r = classify([I(d('2026-03-31'),800,200,800,200), I(d('2026-07-01'),800,200)],
                 d('2026-06-29'), previous_class=C.SUBSTANDARD)
    assert (r.current_class,r.overdue_days,r.arrears_paise)==(C.STANDARD,0,0)


def test_future_due_not_overdue():
    r = classify([I(d('2026-07-01'),800,200)], d('2026-06-29'))
    assert r.current_class == C.STANDARD and not r.default_flag


def test_default_independent_of_class():
    r = classify([I(d(day), 800, 200) for day in ['2026-04-01','2026-05-01','2026-06-01']], d('2026-06-01'))
    assert r.default_flag and r.current_class == C.SMA2


@pytest.mark.parametrize('args', [(800,-1,0,0), (800,200,801,0), (800,200,0,201), (0,0,0,0), (1.5,0,0,0)])
def test_invalid_amounts_rejected(args):
    with pytest.raises(ValueError):
        I(d('2026-03-31'), *args)


def test_unsupported_class_not_silently_downgraded():
    with pytest.raises(ValueError):
        classify([], d('2026-06-29'), previous_class='Doubtful D1')


def test_invalid_default_threshold():
    with pytest.raises(ValueError):
        classify([], d('2026-06-29'), default_after_missed=0)
