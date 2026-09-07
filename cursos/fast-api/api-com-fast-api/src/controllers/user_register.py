from src.models.repositories.interfaces.users_repository import UsersRepositoryInterface

from .interfaces.user_register import UserRegisterInterface

from src.errors.types.http_bad_request_error import HttpBadRequestError

class UserRegister(UserRegisterInterface):
    def __init__(self, users_repository: UsersRepositoryInterface) -> None:
        self.__users_repository = users_repository

    async def register_user(self, user: dict) -> dict:
        self.__validate_user_data(user)

        await self.__registry_user(user)

        return self.__format_response(user)

    def __validate_user_data(self, user: dict) -> None:
        age = user["age"]
        email = user["email"]

        if age < 0 or age > 120:
            raise HttpBadRequestError("Age must be between 0 and 120.")

        if "@" not in email or "." not in email:
            raise HttpBadRequestError("Invalid email address.")

    async def __registry_user(self, user: dict) -> None:
        await self.__users_repository.insert_users(user)

    def __format_response(self, user: dict) -> dict:
        return {
            "type": "USERS",
            "count": 1,
            "attributes": user,      
        }