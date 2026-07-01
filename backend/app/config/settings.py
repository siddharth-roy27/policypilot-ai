"""Application settings configuration using Pydantic Settings."""

from typing import Optional
from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """
    Application settings loaded from environment variables.
    
    This class manages all configuration for the PolicyPilot AI backend,
    including database connections, API keys, and security settings.
    """

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore"
    )

    # Supabase Configuration
    supabase_url: str = Field(..., description="Supabase project URL")
    supabase_anon_key: str = Field(..., description="Supabase anonymous key")
    supabase_service_role_key: str = Field(
        ..., 
        description="Supabase service role key (bypasses RLS)"
    )
    
    # Database Configuration
    database_url: str = Field(
        ...,
        description="PostgreSQL database connection string"
    )
    
    # OpenAI Configuration
    openai_api_key: str = Field(..., description="OpenAI API key")
    openai_model: str = Field(
        default="gpt-4o-mini",
        description="Default OpenAI model to use"
    )
    openai_embedding_model: str = Field(
        default="text-embedding-3-small",
        description="OpenAI embedding model"
    )
    
    # LangSmith Configuration (Optional)
    langsmith_api_key: Optional[str] = Field(
        default=None,
        description="LangSmith API key for tracing"
    )
    langsmith_project: str = Field(
        default="policypilot-ai",
        description="LangSmith project name"
    )
    
    # JWT Authentication
    secret_key: str = Field(
        ...,
        description="Secret key for JWT token signing"
    )
    algorithm: str = Field(
        default="HS256",
        description="JWT algorithm"
    )
    access_token_expire_minutes: int = Field(
        default=30,
        description="Access token expiration time in minutes"
    )
    
    # Application Configuration
    app_name: str = Field(
        default="PolicyPilot AI",
        description="Application name"
    )
    app_version: str = Field(
        default="1.0.0",
        description="Application version"
    )
    debug: bool = Field(
        default=False,
        description="Debug mode"
    )
    
    # CORS Configuration
    cors_origins: list[str] = Field(
        default=["http://localhost:3000"],
        description="Allowed CORS origins"
    )
    
    # File Upload Configuration
    max_file_size: int = Field(
        default=50 * 1024 * 1024,  # 50MB
        description="Maximum file upload size in bytes"
    )
    allowed_file_types: list[str] = Field(
        default=[
            "application/pdf",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            "application/vnd.openxmlformats-officedocument.presentationml.presentation",
            "text/plain",
            "text/csv",
            "text/markdown",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        ],
        description="Allowed MIME types for file uploads"
    )
    
    # RAG Configuration
    chunk_size: int = Field(
        default=1000,
        description="Text chunk size for document processing"
    )
    chunk_overlap: int = Field(
        default=200,
        description="Text chunk overlap for document processing"
    )
    max_retrieved_docs: int = Field(
        default=5,
        description="Maximum number of documents to retrieve"
    )
    
    # Vector Store Configuration
    vector_dimension: int = Field(
        default=1536,
        description="Vector dimension for embeddings"
    )
    
    # Redis Configuration (Optional)
    redis_url: Optional[str] = Field(
        default=None,
        description="Redis connection URL for caching"
    )
    
    @field_validator("cors_origins", mode="before")
    @classmethod
    def parse_cors_origins(cls, v: str | list[str]) -> list[str]:
        """Parse CORS origins from string or list."""
        if isinstance(v, str):
            return [origin.strip() for origin in v.split(",")]
        return v
    
    @field_validator("allowed_file_types", mode="before")
    @classmethod
    def parse_allowed_file_types(cls, v: str | list[str]) -> list[str]:
        """Parse allowed file types from string or list."""
        if isinstance(v, str):
            return [file_type.strip() for file_type in v.split(",")]
        return v


# Global settings instance
settings = Settings()
