from fastapi import HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

from .types.http_bad_request_error import HttpBadRequestError

def error_handler(exception: Exception) -> HTTPException:
    if isinstance(exception, HttpBadRequestError):
        # Logging when this error occurs

        raise HTTPException(
            status_code=exception.status_code, 
            detail=exception.message
        )

    raise HTTPException(
        status_code=500,
        detail="Unexpected error"
    )


async def request_validation_error_handler(
    request: Request, exc: RequestValidationError
) -> JSONResponse:
    del request

    detail = {}

    for error in exc.errors():
        field_name = str(error["loc"][-1])
        detail[field_name] = error["msg"]

    return JSONResponse(status_code=422, content={"detail": detail})
