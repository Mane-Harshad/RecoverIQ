"""Oldest-due-first payment appropriation, exact reversal, and HMAC webhook verification (M9)."""
import hashlib
import hmac
import os
from app.domain.irac import InstalmentBalance
from app.domain.irac_extended import classify_extended

DEV_WEBHOOK_FALLBACK = 'recoveriq-dev-sandbox-webhook-secret-change-in-prod'


def webhook_secret() -> bytes:
    return (os.environ.get('RECOVERIQ_WEBHOOK_SECRET') or DEV_WEBHOOK_FALLBACK).encode('utf-8')


def sign_webhook_payload(raw_bytes: bytes) -> str:
    return hmac.new(webhook_secret(), raw_bytes, hashlib.sha256).hexdigest()


def verify_webhook_signature(raw_bytes: bytes, signature: str | None) -> bool:
    if not signature:
        return False
    expected = sign_webhook_payload(raw_bytes)
    return hmac.compare_digest(expected, signature.strip().lower())


def allocate_oldest_due_first(instalments: list, amount_paise: int) -> list[dict]:
    """Allocate payment across unpaid instalments oldest due date first (interest then principal per due)."""
    remaining = amount_paise
    allocations: list[dict] = []
    ordered = sorted(instalments, key=lambda i: (i.due_date, i.sequence))
    for inst in ordered:
        if remaining <= 0:
            break
        int_out = inst.interest_due_paise - inst.interest_paid_paise
        pri_out = inst.principal_due_paise - inst.principal_paid_paise
        if int_out + pri_out <= 0:
            continue
        int_pay = min(remaining, int_out)
        remaining -= int_pay
        pri_pay = min(remaining, pri_out)
        remaining -= pri_pay
        if int_pay > 0 or pri_pay > 0:
            allocations.append({
                'instalment': inst,
                'principal_applied_paise': pri_pay,
                'interest_applied_paise': int_pay,
            })
    return allocations


def recompute_snapshot_after_payment(
    *,
    instalments: list,
    as_of,
    lender_type: str,
    nbfc_layer: str | None,
    previous_class: str,
    npa_since,
    age_basis: str,
):
    balances = [
        InstalmentBalance(
            i.due_date,
            i.principal_due_paise,
            i.interest_due_paise,
            i.principal_paid_paise,
            i.interest_paid_paise,
        )
        for i in instalments
    ]
    return classify_extended(
        balances,
        as_of,
        lender_type=lender_type,
        layer=nbfc_layer,
        previous_class=previous_class,
        npa_since=npa_since,
        age_basis=age_basis,
    )
