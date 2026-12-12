from fastapi import FastAPI
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app.db.session import make_engine

app = FastAPI(title="RecoverIQ API", version="0.8.0", docs_url=None, redoc_url=None, openapi_url=None)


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
            connection.execute(text("SELECT 1 FROM case_profile WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM case_contact WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM contact_preference WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM consent_record WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM irac_financial_input WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM day_end_run WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM risk_signal WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM risk_assessment WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM credit_observation WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM risk_override WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM agent_profile WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM case_allocation WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM communication_log WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM borrower_access_token WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM borrower_action_request WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM payment_intent WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM payment_allocation WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM promise_to_pay WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM dispute_record WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM field_visit WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM borrower_note WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM borrower_note_version WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM rule_config_version WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM model_version_record WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM bureau_update_item WHERE 1=0"))
            connection.execute(text("SELECT 1 FROM retention_policy WHERE 1=0"))
        return {"status": "ready"}
    except Exception:
        # Do not expose connection strings, database errors or credentials.
        return JSONResponse(status_code=503, content={"status": "not_ready"})
    finally:
        if engine is not None:
            engine.dispose()


from app.routes import router
app.include_router(router)

from app.privacy_routes import router as privacy_router
app.include_router(privacy_router)

from app.irac_routes import router as irac_router
app.include_router(irac_router)

from app.risk_routes import router as risk_router
app.include_router(risk_router)

from app.credit_routes import router as credit_router
app.include_router(credit_router)

from app.allocation_routes import router as allocation_router
app.include_router(allocation_router)

from app.compliance_routes import router as compliance_router
app.include_router(compliance_router)

from app.payments_routes import router as payments_router
app.include_router(payments_router)

from app.promises_routes import router as promises_router
app.include_router(promises_router)

from app.visits_routes import router as visits_router
app.include_router(visits_router)

from app.analytics_routes import router as analytics_router
app.include_router(analytics_router)

from app.governance_routes import router as governance_router
app.include_router(governance_router)

from app.simulation_routes import router as simulation_router
app.include_router(simulation_router)
