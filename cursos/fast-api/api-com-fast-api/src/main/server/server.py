from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError

from src.errors.error_handler import request_validation_error_handler
from src.main.routes.users_routes import users_routes

app = FastAPI()

app.add_exception_handler(RequestValidationError, request_validation_error_handler)
app.include_router(users_routes)
