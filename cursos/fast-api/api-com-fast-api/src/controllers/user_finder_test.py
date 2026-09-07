import pytest

from .user_finder import UserFinder

class UserRepositoryMock:
    def __init__(self):
        self.get_user_by_username_att = {}

    async def get_user_by_username(self, username: str) -> dict:
        self.get_user_by_username_att["username"] = username

        return {"username": username}

@pytest.mark.asyncio
async def test_find_user_by_username():
    user_repo = UserRepositoryMock()
    user_finder = UserFinder(user_repo)

    username = "rocketseat"

    response = await user_finder.find_user_by_username(username)

    assert user_repo.get_user_by_username_att["username"] == username

    assert response["type"] == "USERS"
    assert response["count"] == 1
    assert response["attributes"] == {"username": username}
