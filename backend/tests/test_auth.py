import pytest
from unittest.mock import patch
from httpx import AsyncClient, ASGITransport
import uuid

from app.core.app import create_app
from app.models.user import User
from app.core.security import SupabaseUser

from app.api.deps import get_db

# Create a mock session that just raises an exception to simulate a DB failure cleanly,
# or mock it to return a fake user. Let's just override the dependency.
from datetime import datetime

async def override_get_db():
    class MockSession:
        async def execute(self, *args, **kwargs):
            class MockResult:
                def scalars(self):
                    class MockScalars:
                        def first(self):
                            return User(
                                id=uuid.uuid4(), 
                                email="test@example.com", 
                                is_active=True,
                                created_at=datetime.utcnow(),
                                updated_at=datetime.utcnow()
                            )
                    return MockScalars()
            return MockResult()
    yield MockSession()

@pytest.fixture
async def async_client():
    app = create_app()
    app.dependency_overrides[get_db] = override_get_db
    async with AsyncClient(
        transport=ASGITransport(app=app), base_url="http://test"
    ) as client:
        yield client


@pytest.mark.asyncio
async def test_auth_me_unauthorized(async_client):
    response = await async_client.get("/api/v1/auth/me")
    assert response.status_code == 403 # HTTPBearer returns 403 when no token is present


@pytest.mark.asyncio
@patch("app.api.deps.verify_supabase_token")
async def test_auth_me_success(mock_verify, async_client):
    # Setup mock user
    fake_uuid = str(uuid.uuid4())
    mock_verify.return_value = SupabaseUser(
        id=fake_uuid,
        email="test@example.com",
        app_metadata={},
        user_metadata={"full_name": "Test User"},
        aud="authenticated",
        role="authenticated"
    )

    # First request: should retrieve the mocked user
    response = await async_client.get(
        "/api/v1/auth/me",
        headers={"Authorization": "Bearer fake_token"}
    )
    
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "test@example.com"

