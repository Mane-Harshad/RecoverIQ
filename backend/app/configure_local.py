"""Write an existing SQLite development configuration without overwriting secrets or data."""
import os
import secrets
from pathlib import Path
from app.config import BACKEND_ROOT


def main():
    root=BACKEND_ROOT
    target=root/'.env'
    if target.exists():
        print('Existing backend/.env left unchanged. Check DATABASE_URL and RECOVERIQ_JWT_SECRET in that file.');return
    # Only persist the known Phase 1B/1C SQLite database. Never silently create a new one.
    db=root/'recoveriq_dev.db'
    if not db.is_file():
        raise SystemExit('Existing recoveriq_dev.db not found. No .env was written. If using PostgreSQL, configure your existing database manually.')
    current=os.environ.get('DATABASE_URL')
    if current and current not in ('sqlite:///./recoveriq_dev.db','sqlite:///recoveriq_dev.db',f'sqlite:///{db.as_posix()}'):
        raise SystemExit('A different DATABASE_URL is already set. Refusing to change your database configuration.')
    secret=os.environ.get('RECOVERIQ_JWT_SECRET') or secrets.token_urlsafe(48)
    if len(secret.encode())<32 or '\n' in secret or '\r' in secret:
        raise SystemExit('Existing JWT secret is invalid; no .env written.')
    # Dotenv single-quoted strings preserve literal values; escape backslash and apostrophe.
    def quote(v):return "'"+v.replace('\\','\\\\').replace("'","\\'")+"'"
    with target.open('x',encoding='utf-8') as stream:
        stream.write(f"DATABASE_URL={quote('sqlite:///'+db.as_posix())}\nRECOVERIQ_JWT_SECRET={quote(secret)}\n")
    print('Saved backend/.env for the existing SQLite database. No data or credentials were reset.')

if __name__=='__main__':main()
