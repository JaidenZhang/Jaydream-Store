from database import db
import datetime
from sqlalchemy import Index

class AuthLoginAttempt(db.Model):
    __tablename__ = "auth_login_attempt"

    id = db.Column(db.Integer, primary_key=True)
    key = db.Column(db.String(64), nullable=False)
    created_at = db.Column(
        db.DateTime,
        nullable=False,
        default=lambda: datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None)
    )

    __table_args__ = (
        Index("ix_auth_attempt_key_created", "key", "created_at"),
    )

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(150), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)


class AccountProfile(db.Model):
    """Tabel untuk menyimpan role user (user biasa atau admin)."""
    __tablename__ = "auth_account_profile"
    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), primary_key=True)
    role = db.Column(db.String(20), nullable=False, default="user")
    created_at = db.Column(db.DateTime, nullable=False, server_default=db.func.now())


class UserSession(db.Model):
    """Tabel buatan sendiri untuk menyimpan sesi login aktif tanpa pihak ketiga."""
    __tablename__ = "user_session"
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)
    token = db.Column(db.String(128), unique=True, nullable=False, index=True)
    csrf_token = db.Column(db.String(128), nullable=False)
    expires_at = db.Column(db.DateTime, nullable=False)
    created_at = db.Column(
        db.DateTime,
        nullable=False,
        default=lambda: datetime.datetime.now(datetime.timezone.utc)
    )


class Order(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    order_id = db.Column(db.String(100), unique=True, nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=True)
    product_id = db.Column(db.Integer, nullable=False)
    product_name = db.Column(db.String(255), nullable=False)
    email = db.Column(db.String(150), nullable=False)
    price = db.Column(db.Integer, nullable=False)
    payment_status = db.Column(db.String(30), default="pending")
    email_status = db.Column(db.String(30), default="pending")
    created_at = db.Column(db.DateTime, server_default=db.func.now())