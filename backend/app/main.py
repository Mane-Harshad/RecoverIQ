from fastapi import FastAPI
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app.db.session import make_engine

app = FastAPI(title="RecoverIQ API", version="0.2.0", docs_url=None, redoc_url=None, openapi_url=None)


@app.get("/health")
def health():
    return {"service": "recoveriq", "status": "ok"}


@app.get("/ready")
def ready():
    engine = None
    try:
        engine = make_engine()
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
            connection.execute(text("SELECT 1 FROM recovery_case WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM staff WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM case_event WHERE 1=0"))
        return {"status": "ready"}
    except Exception:
        # Do not expose connection strings, database errors or credentials.
        return JSONResponse(status_code=503, content={"status": "not_ready"})
    finally:
        if engine is not None:
            engine.dispose()


from app.routes import router
app.include_router(router)
