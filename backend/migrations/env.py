from alembic import context
from app.db.models import Base
from app.db.session import make_engine

if context.is_offline_mode():
    raise RuntimeError("Use an online migration with a configured development database")

engine = make_engine()
try:
    with engine.connect() as connection:
        context.configure(connection=connection, target_metadata=Base.metadata)
        with context.begin_transaction():
            context.run_migrations()
finally:
    engine.dispose()
