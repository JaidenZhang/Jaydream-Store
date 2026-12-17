
import os
import time
import secrets
import hashlib
import hmac
import datetime

from functools import wraps

from flask import (
    Blueprint, current_app, g, jsonify,
    request, make_response
)
from flask_cors import CORS
from sqlalchemy import func
from sqlalchemy.exc import IntegrityError
from werkzeug.security import (
    check_password_hash,
    generate_password_hash
)

from database import db
from models import (
    User,
    AccountProfile,
    UserSession,
    AuthLoginAttempt
)

auth = Blueprint("auth", __name__)

SESSION_COOKIE_NAME = "jd_session"
SESSION_HOURS = 8

DUMMY_PASSWORD_HASH = None


def utcnow():
    return datetime.datetime.now(
        datetime.timezone.utc
    ).replace(tzinfo=None)


def fail(message, status):
    return jsonify(
        success=False,
        message=message
    ), status


def hash_token(token):
    return hashlib.sha256(
        token.encode("utf-8")
    ).hexdigest()


def public_user(user):
    profile = db.session.get(AccountProfile, user.id)

    return {
        "id": user.id,
        "username": user.username,
        "email": user.email,
        "role": profile.role if profile else "user"
    }


def is_valid_email(email):
    if not isinstance(email, str):
        return False

    if len(email) > 150 or "@" not in email:
        return False

    local, domain = email.rsplit("@", 1)

    return bool(
        local
        and domain
        and "." in domain
        and not domain.startswith(".")
        and not domain.endswith(".")
    )


def init_auth(app):
    default_origins = (
        "https://jaydream.store,"
        "https://www.jaydream.store,"
        "http://localhost:5500,"
        "http://127.0.0.1:5500"
    )

    origins = [
        value.strip().rstrip("/")
        for value in os.getenv(
            "AUTH_ALLOWED_ORIGINS",
            default_origins
        ).split(",")
        if value.strip()
    ]

    app.config["AUTH_ALLOWED_ORIGINS"] = origins

    CORS(
        app,
        resources={
            r"/(register|login|logout|me|contact)": {
                "origins": origins,
                "supports_credentials": True,
                "allow_headers": [
                    "Content-Type",
                    "X-CSRF-TOKEN"
                ],
                "methods": [
                    "GET",
                    "POST",
                    "OPTIONS"
                ]
            }
        }
    )

    global DUMMY_PASSWORD_HASH

    DUMMY_PASSWORD_HASH = generate_password_hash(
        secrets.token_urlsafe(32)
    )

    app.register_blueprint(auth)


@auth.after_request
def private_response(response):
    response.headers["Cache-Control"] = "no-store"
    response.headers["Pragma"] = "no-cache"
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"

    return response


def credentials(register=False):
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        raise ValueError("Data tidak valid.")

    email = data.get("email")
    password = data.get("password")

    if not isinstance(email, str):
        raise ValueError("Email tidak valid.")

    if not isinstance(password, str):
        raise ValueError("Password tidak valid.")

    email = email.strip().lower()

    if len(email) > 150:
        raise ValueError("Email terlalu panjang.")

    if not 1 <= len(password) <= 128:
        raise ValueError("Password tidak valid.")

    if not is_valid_email(email):
        raise ValueError("Format email tidak valid.")

    username = data.get("username")

    if register:
        if not isinstance(username, str):
            raise ValueError("Username wajib diisi.")

        username = username.strip()

        if not 3 <= len(username) <= 100:
            raise ValueError(
                "Username harus 3 sampai 100 karakter."
            )

        if len(password) < 8:
            raise ValueError(
                "Password minimal 8 karakter."
            )

    return email, password, username


def rate_key(value):
    return hashlib.sha256(
        value.encode("utf-8")
    ).hexdigest()


def check_rate_limits(limits):
    """
    limits:
    [(key, maximum, window_seconds), ...]
    """

    now = utcnow()

    for key, maximum, window in limits:
        cutoff = now - datetime.timedelta(
            seconds=window
        )

        count = AuthLoginAttempt.query.filter(
            AuthLoginAttempt.key == key,
            AuthLoginAttempt.created_at >= cutoff
        ).count()

        if count >= maximum:
            oldest = AuthLoginAttempt.query.filter(
                AuthLoginAttempt.key == key,
                AuthLoginAttempt.created_at >= cutoff
            ).order_by(
                AuthLoginAttempt.created_at.asc()
            ).first()

            retry_after = max(
                1,
                int(
                    (oldest.created_at - cutoff).total_seconds()
                ) + 1
            )

            response = jsonify(
                success=False,
                message="Terlalu banyak percobaan. Coba lagi nanti."
            )

            response.status_code = 429
            response.headers["Retry-After"] = str(retry_after)

            return response

    for key, maximum, window in limits:
        db.session.add(
            AuthLoginAttempt(
                key=key,
                created_at=now
            )
        )

    db.session.commit()

    return None


def clear_rate_key(key):
    AuthLoginAttempt.query.filter_by(
        key=key
    ).delete(synchronize_session=False)

    db.session.commit()


def account_required(view):
    @wraps(view)
    def wrapped(*args, **kwargs):
        raw_token = request.cookies.get(
            SESSION_COOKIE_NAME
        )

        if not raw_token:
            return fail(
                "Sesi tidak tersedia. Silakan login.",
                401
            )

        token_hash = hash_token(raw_token)

        session_record = UserSession.query.filter_by(
            token=token_hash
        ).first()

        if not session_record:
            return fail("Sesi tidak valid.", 401)

        if session_record.expires_at < utcnow():
            db.session.delete(session_record)
            db.session.commit()

            return fail(
                "Sesi telah berakhir. Silakan login kembali.",
                401
            )

        user = db.session.get(
            User,
            session_record.user_id
        )

        if user is None:
            db.session.delete(session_record)
            db.session.commit()

            return fail("Akun tidak ditemukan.", 401)

        g.current_user = user
        g.current_session = session_record

        return view(*args, **kwargs)

    return wrapped


def csrf_required(view):
    @wraps(view)
    def wrapped(*args, **kwargs):
        supplied = request.headers.get(
            "X-CSRF-TOKEN",
            ""
        )

        expected = g.current_session.csrf_token

        if not supplied or not hmac.compare_digest(
            supplied,
            expected
        ):
            return fail(
                "Verifikasi keamanan gagal. Muat ulang halaman.",
                403
            )

        return view(*args, **kwargs)

    return wrapped


def admin_required(view):
    @wraps(view)
    @account_required
    def wrapped(*args, **kwargs):
        profile = db.session.get(
            AccountProfile,
            g.current_user.id
        )

        if not profile or profile.role != "admin":
            return fail(
                "Akses admin diperlukan.",
                403
            )

        return view(*args, **kwargs)

    return wrapped


@auth.post("/register")
def register():
    ip = request.remote_addr or "unknown"

    limited = check_rate_limits([
        (
            rate_key("register-ip:" + ip),
            5,
            3600
        )
    ])

    if limited:
        return limited

    try:
        email, password, username = credentials(
            register=True
        )
    except ValueError as error:
        return fail(str(error), 400)

    existing = User.query.filter(
        func.lower(User.email) == email
    ).first()

    if existing:
        return fail(
            "Email sudah digunakan.",
            409
        )

    user = User(
        username=username,
        email=email,
        password=generate_password_hash(password)
    )

    try:
        db.session.add(user)
        db.session.flush()

        db.session.add(
            AccountProfile(
                user_id=user.id,
                role="user"
            )
        )

        db.session.commit()

    except IntegrityError:
        db.session.rollback()

        return fail(
            "Email sudah digunakan.",
            409
        )

    return jsonify(
        success=True,
        message="Akun berhasil dibuat. Silakan login."
    ), 201


@auth.post("/login")
def login():
    ip = request.remote_addr or "unknown"

    data = request.get_json(silent=True)

    email = ""

    if isinstance(data, dict):
        supplied_email = data.get("email")

        if isinstance(supplied_email, str):
            email = supplied_email.strip().lower()[:150]

    limits = [
        (
            rate_key("login-ip:" + ip),
            30,
            900
        )
    ]

    if email:
        limits.append(
            (
                rate_key("login-email:" + email),
                8,
                900
            )
        )

    limited = check_rate_limits(limits)

    if limited:
        return limited

    try:
        email, password, _username = credentials()

    except ValueError:
        return fail(
            "Email atau password salah.",
            401
        )

    user = User.query.filter(
        func.lower(User.email) == email
    ).first()

    password_hash = (
        user.password
        if user
        else DUMMY_PASSWORD_HASH
    )

    valid = check_password_hash(
        password_hash,
        password
    )

    if not user or not valid:
        return fail(
            "Email atau password salah.",
            401
        )

    profile = db.session.get(
        AccountProfile,
        user.id
    )

    if profile is None:
        db.session.add(
            AccountProfile(
                user_id=user.id,
                role="user"
            )
        )

    raw_token = secrets.token_urlsafe(48)
    stored_token = hash_token(raw_token)

    csrf_token = secrets.token_urlsafe(32)

    expires = utcnow() + datetime.timedelta(
        hours=SESSION_HOURS
    )

    new_session = UserSession(
        user_id=user.id,
        token=stored_token,
        csrf_token=csrf_token,
        expires_at=expires
    )

    db.session.add(new_session)
    db.session.commit()

    clear_rate_key(
        rate_key("login-email:" + email)
    )

    response = make_response(
        jsonify(
            success=True,
            user=public_user(user),
            csrf_token=csrf_token
        )
    )

    secure_cookie = (
        request.is_secure
        or os.getenv("APP_ENV") == "production"
    )

    response.set_cookie(
        SESSION_COOKIE_NAME,
        raw_token,
        max_age=SESSION_HOURS * 3600,
        httponly=True,
        secure=secure_cookie,
        samesite="Lax",
        path="/"
    )

    return response


@auth.get("/me")
@account_required
def me():
    return jsonify(
        success=True,
        user=public_user(g.current_user),
        csrf_token=g.current_session.csrf_token
    )


@auth.post("/logout")
@account_required
@csrf_required
def logout():
    db.session.delete(g.current_session)
    db.session.commit()

    response = make_response(
        jsonify(
            success=True,
            message="Logout berhasil."
        )
    )

    response.delete_cookie(
        SESSION_COOKIE_NAME,
        path="/",
        secure=(
            request.is_secure
            or os.getenv("APP_ENV") == "production"
        ),
        httponly=True,
        samesite="Lax"
    )

    return response
