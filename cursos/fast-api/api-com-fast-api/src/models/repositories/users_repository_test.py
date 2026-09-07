import pytest

from uuid import uuid4

from .users_repository import UsersRepository

@pytest.mark.asyncio
async def test_insert_users():
    username = f"john-doe-{uuid4()}"
    new_user = {
        "username": username,
        "email": f"{uuid4()}@doe.com",
        "password": "123456",
        "age": 30
    }

    repo = UsersRepository()

    await repo.insert_users(new_user)

@pytest.mark.asyncio
async def test_get_user_by_username():
    username = f"john-doe-{uuid4()}"
    new_user = {
        "username": username,
        "email": f"{uuid4()}@doe.com",
        "password": "123456",
        "age": 30
    }

    repo = UsersRepository()

    await repo.insert_users(new_user)

    user = await repo.get_user_by_username(username)

    assert user is not None
    assert user["username"] == username

@pytest.mark.asyncio
async def test_get_user_by_email():
    email = f"{uuid4()}@doe.com"
    username = f"jane-doe-{uuid4()}"
    new_user = {
        "username": username,
        "email": email,
        "password": "123456",
        "age": 28
    }

    repo = UsersRepository()

    await repo.insert_users(new_user)

    user = await repo.get_user_by_email(email)

    assert user is not None
    assert user["email"] == email
