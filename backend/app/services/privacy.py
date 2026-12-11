"""Authenticated field encryption with case/field-bound associated data."""
import base64
import os
from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from fastapi import HTTPException
from app.config import load_local_environment


def contact_key():
    load_local_environment()
    try:
        key = base64.b64decode(os.environ.get('RECOVERIQ_CONTACT_KEY', ''), altchars=b'-_', validate=True)
        if len(key) != 32:
            raise ValueError()
        return key
    except (ValueError, TypeError):
        raise HTTPException(503, 'Contact encryption key is missing or invalid') from None


def _aad(case_id, field):
    return f'recoveriq:contact:v1:{case_id}:{field}'.encode('utf-8')


def encrypt(case_id, field, value):
    nonce = os.urandom(12)
    data = AESGCM(contact_key()).encrypt(nonce, value.encode('utf-8'), _aad(case_id, field))
    return 'v1:' + base64.urlsafe_b64encode(nonce + data).decode('ascii')


def decrypt(case_id, field, value):
    key = contact_key()
    try:
        if not value.startswith('v1:'):
            raise ValueError()
        data = base64.b64decode(value[3:], altchars=b'-_', validate=True)
        return AESGCM(key).decrypt(data[:12], data[12:], _aad(case_id, field)).decode('utf-8')
    except (ValueError, InvalidTag, UnicodeError):
        raise HTTPException(503, 'Encrypted contact data cannot be read') from None
