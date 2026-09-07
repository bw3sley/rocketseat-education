from sqlalchemy import insert, select

from src.models.entities.users import Users
from src.models.settings.connection import Connection

from .interfaces.user_repository import UsersRepositoryInterface

class UsersRepository(UsersRepositoryInterface):
    async def insert_users(self, user: dict) -> None:
        async with Connection() as db:
            query = insert(Users).values(
                username=user["username"],
                email=user["email"],
                age=user["age"],
                password=user["password"]
            )

            await db.session.execute(query)
            await db.session.commit()

    async def get_user_by_username(self, username: str) -> dict:
        async with Connection() as db:
            query = (
                select(Users).where(Users.c.username == username)
            )

            result = await db.session.execute(query)
            rows = result.fetchall()

            user_list = [dict(row._mapping) for row in rows]

            if user_list:
                return user_list[0]
            else:
                return None

    async def get_user_by_email(self, email: str) -> dict:
        async with Connection() as db:
            query = (
                select(Users).where(Users.c.email == email)
            )

            result = await db.session.execute(query)
            user = result.mappings().one_or_none()

            if user:
                return dict(user)
            else:
                return None
