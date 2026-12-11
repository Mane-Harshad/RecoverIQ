"""RecoverIQ specification v1.0 §3.3–3.4: baseline term-loan rules.

Amounts are integer paise and balances must reflect the specified day-end.
Not a complete implementation of all lender-specific regulatory rules.
"""
from dataclasses import dataclass
from datetime import date
from enum import Enum
from typing import Iterable

RULE_VERSION = "term-loan-baseline-v1"


class IracClass(str, Enum):
    STANDARD = "Standard"
    SMA0 = "SMA-0"
    SMA1 = "SMA-1"
    SMA2 = "SMA-2"
    SUBSTANDARD = "Sub-standard"


@dataclass(frozen=True)
class InstalmentBalance:
    due_date: date
    principal_due_paise: int
    interest_due_paise: int
    principal_paid_paise: int = 0
    interest_paid_paise: int = 0

    def __post_init__(self) -> None:
        values = (self.principal_due_paise, self.interest_due_paise,
                  self.principal_paid_paise, self.interest_paid_paise)
        if any(type(v) is not int or v < 0 for v in values):
            raise ValueError("Money must be non-negative integer paise")
        if self.principal_paid_paise > self.principal_due_paise:
            raise ValueError("Principal payment exceeds scheduled principal")
        if self.interest_paid_paise > self.interest_due_paise:
            raise ValueError("Interest payment exceeds scheduled interest")
        if not self.principal_due_paise + self.interest_due_paise:
            raise ValueError("Instalment must have scheduled principal or interest")

    @property
    def outstanding_paise(self) -> int:
        return (self.principal_due_paise - self.principal_paid_paise
                + self.interest_due_paise - self.interest_paid_paise)


@dataclass(frozen=True)
class Classification:
    as_of: date
    overdue_days: int
    current_class: IracClass
    oldest_unpaid_due_date: date | None
    arrears_paise: int
    missed_instalments: int
    default_flag: bool
    rule_version: str = RULE_VERSION


def classify_day_end(
    instalments: Iterable[InstalmentBalance],
    as_of: date,
    *,
    previous_class: IracClass = IracClass.STANDARD,
    default_after_missed: int = 3,
) -> Classification:
    """Evaluate already-reconciled balances at day-end, not historical replay.

    The current phase covers Standard through initial Sub-standard only.
    An already sub-standard account cannot be upgraded with residual arrears.
    Doubtful/loss, borrower-wide rules and lender-specific variants are not
    silently approximated here; they require additional policy implementation.
    """
    if not isinstance(previous_class, IracClass):
        raise ValueError("Unsupported previous classification")
    if type(default_after_missed) is not int or default_after_missed < 1:
        raise ValueError("Default threshold must be a positive integer")
    overdue = [i for i in instalments if i.due_date <= as_of and i.outstanding_paise > 0]
    oldest = min((i.due_date for i in overdue), default=None)
    dpd = (as_of - oldest).days + 1 if oldest else 0
    if not overdue:
        cls = IracClass.STANDARD
    elif previous_class == IracClass.SUBSTANDARD or dpd >= 91:
        cls = IracClass.SUBSTANDARD
    elif dpd >= 61:
        cls = IracClass.SMA2
    elif dpd >= 31:
        cls = IracClass.SMA1
    else:
        cls = IracClass.SMA0
    return Classification(as_of, dpd, cls, oldest,
                          sum(i.outstanding_paise for i in overdue), len(overdue),
                          len(overdue) >= default_after_missed)
