from fastapi import Depends
from fastapi import HTTPException

from fastapi.security import HTTPBearer
from fastapi.security import HTTPAuthorizationCredentials

from jose import jwt
from jose import JWTError

from sqlalchemy.orm import Session

from app.database import get_db
from app.config import settings

from app.models.user import User


security = HTTPBearer()


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):

    token = credentials.credentials

    credentials_exception = HTTPException(
        status_code=401,
        detail="Invalid Token"
    )

    try:

        payload = jwt.decode(
            token,
            settings.SECRET_KEY,
            algorithms=[settings.ALGORITHM]
        )

        user_id = payload.get("user_id")

        if user_id is None:
            raise credentials_exception

    except JWTError:

        raise credentials_exception

    user = db.query(User).filter(
        User.id == user_id
    ).first()

    if not user:

        raise credentials_exception

    return user


def customer_required(
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "customer":

        raise HTTPException(
            status_code=403,
            detail="Customer access only."
        )

    return current_user


def guide_required(
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "guide":

        raise HTTPException(
            status_code=403,
            detail="Guide access only."
        )

    return current_user


def admin_required(
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":

        raise HTTPException(
            status_code=403,
            detail="Admin access only."
        )

    return current_user