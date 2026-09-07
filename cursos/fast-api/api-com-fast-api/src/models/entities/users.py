from sqlalchemy import Table, Column, Integer, String

from src.models.settings.metadata import metadata

Users = Table(
    "users",
    metadata,
    Column("id", Integer, primary_key=True),
    Column("username", String, nullable=False, unique=True),
    Column("age", Integer, nullable=False),
    Column("email", String, nullable=False, unique=True),
    Column("password", String, nullable=False)
)
