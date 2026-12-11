"""Local development only: add an independent encryption key to an existing .env."""
import os
import base64
from sqlalchemy import select, func
from sqlalchemy.orm import Session
from sqlalchemy.engine import make_url
from app.config import BACKEND_ROOT, load_local_environment
from app.db.models import CaseContact, ContactPreference
from app.db.session import make_engine, database_url
from app.services.privacy import contact_key


def main():
    target = BACKEND_ROOT / '.env'
    if not target.is_file():
        raise SystemExit('Existing backend/.env required. Run app.configure_local first.')
    load_local_environment()
    if 'RECOVERIQ_CONTACT_KEY' in os.environ:
        contact_key()
        print('Existing contact key retained. Never rotate it by replacing this value.')
        return
    url = make_url(database_url())
    if url.get_backend_name() == 'sqlite':
        from pathlib import Path
        if not url.database or not Path(url.database).is_file():
            raise SystemExit('Existing database not found; no key written.')
    engine = make_engine()
    try:
        with Session(engine) as db:
            count = db.scalar(select(func.count()).select_from(CaseContact))
            places = db.scalar(select(func.count()).select_from(ContactPreference).where(ContactPreference.place_cipher.is_not(None)))
            if count or places:
                raise SystemExit('Encrypted records already exist. Restore the original key; no new key written.')
    finally:
        engine.dispose()
    key = base64.urlsafe_b64encode(os.urandom(32)).decode('ascii')
    with target.open('a', encoding='utf-8') as stream:
        stream.write(f"\nRECOVERIQ_CONTACT_KEY='{key}'\n")
    print('Independent contact encryption key saved to backend/.env. Back up securely; do not commit it.')

if __name__ == '__main__':
    main()
