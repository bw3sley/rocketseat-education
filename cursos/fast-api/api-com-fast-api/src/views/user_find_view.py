from src.controllers.interfaces.user_finder import UserFinderInterface

from .http_types.http_request import HttpRequest
from .http_types.http_response import HttpResponse

from src.errors.error_handler import error_handler

class UserFinderView:
    def __init__(self, controller: UserFinderInterface) -> None:
        self.__controller = controller

    async def handle_find_user_by_username(
        self,
        http_request: HttpRequest
    ) -> HttpResponse:
        try:
            username = http_request.path_params["username"]
            response = await self.__controller.find_user_by_username(username)
            return HttpResponse(body=response, status_code=200)
        
        except Exception as exception:
            error_handler(exception)
