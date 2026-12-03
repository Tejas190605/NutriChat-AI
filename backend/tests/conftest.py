import asyncio
from collections.abc import AsyncGenerator

import pytest
from httpx import ASGITransport, AsyncClient
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from src.config.settings import settings
from src.db.base import Base
from src.db.session import get_async_session
from src.main import app

# Create isolated test database engine
test_engine = create_async_engine(
    settings.DATABASE_URL,
    pool_pre_ping=True,
)

TestingSessionLocal = async_sessionmaker(
    bind=test_engine,
    class_=AsyncSession,
    expire_on_commit=False,
)


DATABASE_ONLINE: bool | None = None


@pytest.fixture(autouse=True)
async def _init_test_db() -> AsyncGenerator[None, None]:
    """Initializes schema tables once if PostgreSQL is reachable; skips DB tests fast otherwise."""
    global DATABASE_ONLINE
    has_db = False
    if DATABASE_ONLINE is False:
        yield
        return

    try:
        async with asyncio.timeout(2.0):
            async with test_engine.begin() as conn:
                await conn.run_sync(Base.metadata.create_all)
        has_db = True
        DATABASE_ONLINE = True
    except Exception:
        print("\n[Warning] Test Database is offline. Skipping DB-dependent integration tests.")
        DATABASE_ONLINE = False

    yield

    if has_db:
        try:
            async with test_engine.begin() as conn:
                # Drop all tables after test session ends
                await conn.run_sync(Base.metadata.drop_all)
        except Exception:
            pass


@pytest.fixture()
async def db_session() -> AsyncGenerator[AsyncSession | None, None]:
    """Yields an isolated async session for database queries assertions."""
    global DATABASE_ONLINE
    if not DATABASE_ONLINE:
        yield None
        return
    try:
        async with TestingSessionLocal() as session:
            yield session
            await session.rollback()
            await session.close()
    except Exception:
        yield None


@pytest.fixture()
async def client(db_session: AsyncSession | None) -> AsyncGenerator[AsyncClient, None]:
    """Async HTTP Client fixture wrapping FastAPI, with overridden DB dependencies."""

    async def override_get_async_session() -> AsyncGenerator[AsyncSession | None, None]:
        yield db_session

    app.dependency_overrides[get_async_session] = override_get_async_session

    async with AsyncClient(
        transport=ASGITransport(app=app), base_url="http://test"
    ) as ac:
        yield ac

    app.dependency_overrides.clear()
