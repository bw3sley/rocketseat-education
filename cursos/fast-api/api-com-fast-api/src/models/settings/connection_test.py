import pytest

from .connection import Connection

@pytest.mark.asyncio
@pytest.mark.skip
async def test_connection():
    async with Connection() as conn:
        assert conn.session is not None