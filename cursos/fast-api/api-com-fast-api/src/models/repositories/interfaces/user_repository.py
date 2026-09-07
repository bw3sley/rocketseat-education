from abc import ABC, abstractmethod

class UsersRepositoryInterface(ABC):
    @abstractmethod
    async def insert_users(self, user: dict) -> None:
        pass

    @abstractmethod
    async def get_user_by_username(self, username: str) -> dict | None:
        pass
