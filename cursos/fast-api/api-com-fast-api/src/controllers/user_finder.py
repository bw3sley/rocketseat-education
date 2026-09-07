from src.models.repositories.interfaces.users_repository import UsersRepositoryInterface

from .interfaces.user_finder import UserFinderInterface

class UserFinder(UserFinderInterface):
    def __init__(self, users_repository: UsersRepositoryInterface) -> None:
        self.__users_repository = users_repository

    async def find_user_by_username(self, username: str) -> dict:
        user = await self.__users_repository.get_user_by_username(username)

        return {
            "type": "USERS",
            "count": 1 if user else 0,
            "attributes": user
        }
