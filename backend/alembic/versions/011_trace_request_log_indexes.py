"""Indexes for trace listing and request log pagination.

Revision ID: 011
Revises: 010
"""

from collections.abc import Sequence

from alembic import op

revision: str = "011"
down_revision: str | Sequence[str] | None = "010"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    op.create_index(
        "ix_traces_tenant_created",
        "traces",
        ["tenant_id", "created_at"],
        unique=False,
    )
    op.create_index(
        "ix_request_log_tenant_created",
        "requests_log",
        ["tenant_id", "created_at"],
        unique=False,
    )


def downgrade() -> None:
    op.drop_index("ix_request_log_tenant_created", table_name="requests_log")
    op.drop_index("ix_traces_tenant_created", table_name="traces")