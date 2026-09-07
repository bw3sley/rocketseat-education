import pytest
from uuid import uuid4

from .user_register import UserRegister

from src.errors.types.http_bad_request_error import HttpBadRequestError

class UserRepositoryMock:
    def __init__(self):
        self.insert_users_att = {}

    async def insert_users(self, user: dict):
        self.insert_users_att["user"] = user

@pytest.mark.asyncio
async def test_register_user():
    user_repository = UserRepositoryMock()
    user_register = UserRegister(user_repository)

    new_user = {
        "username": "john-doe",
        "email": f"{uuid4()}@doe.com",
        "password": "123456",
        "age": 30
    }

    result = await user_register.register_user(new_user)

    assert user_repository.insert_users_att["user"] == new_user

    assert result["type"] == "USERS"
    assert result["count"] == 1
    assert result["attributes"] == new_user

@pytest.mark.asyncio
async def test_register_user_error_age():
    user_repository = UserRepositoryMock()
    user_register = UserRegister(user_repository)

    invalid_new_user = {
        "username": "john-doe",
        "email": f"{uuid4()}@doe.com",
        "password": "123456",
        "age": -10
    }

    with pytest.raises(HttpBadRequestError) as excinfo:
        await user_register.register_user(invalid_new_user)

    assert str(excinfo.value) == "Age must be between 0 and 120."
    assert user_repository.insert_users_att == {}

@pytest.mark.asyncio
async def test_register_user_error_email():
    user_repository = UserRepositoryMock()
    user_register = UserRegister(user_repository)

    invalid_new_user = {
        "username": "john-doe",
        "email": f"johndoe-emailcom",
        "password": "123456",
        "age": 0
    }

    with pytest.raises(HttpBadRequestError) as excinfo:
        await user_register.register_user(invalid_new_user)

    assert str(excinfo.value) == "Invalid email address."
    assert user_repository.insert_users_att == {}
