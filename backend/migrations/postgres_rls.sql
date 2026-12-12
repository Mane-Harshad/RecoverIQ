-- RecoverIQ PostgreSQL Row-Level Security (RLS) policy script (M12.5)
-- Apply on PostgreSQL 16+ after Alembic upgrade head.
-- Session parameters expected per request transaction:
--   SET LOCAL app.portfolio_id = '<portfolio_id>';
--   SET LOCAL app.staff_role = '<agent|l2|l1|executive>';
--   SET LOCAL app.staff_id = '<staff_id>';
--   SET LOCAL app.region = '<region>';
--   SET LOCAL app.branch = '<branch>';

ALTER TABLE case_scope ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS rq_case_scope_select ON case_scope;
CREATE POLICY rq_case_scope_select ON case_scope
FOR SELECT USING (
    EXISTS (
        SELECT 1
        FROM recovery_case rc
        JOIN loan_account la ON la.id = rc.loan_account_id
        WHERE rc.id = case_scope.case_id
          AND la.portfolio_id = current_setting('app.portfolio_id', true)
    )
    AND (
        current_setting('app.staff_role', true) = 'executive'
        OR (current_setting('app.staff_role', true) = 'l1' AND case_scope.region = current_setting('app.region', true))
        OR (current_setting('app.staff_role', true) = 'l2' AND case_scope.region = current_setting('app.region', true) AND case_scope.branch = current_setting('app.branch', true))
        OR (current_setting('app.staff_role', true) = 'agent' AND case_scope.assigned_agent_id = current_setting('app.staff_id', true))
    )
);

ALTER TABLE case_contact ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS rq_case_contact_scope ON case_contact;
CREATE POLICY rq_case_contact_scope ON case_contact
FOR ALL USING (
    EXISTS (SELECT 1 FROM case_scope cs WHERE cs.case_id = case_contact.case_id)
);
