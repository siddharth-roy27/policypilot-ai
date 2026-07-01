"""Supabase client utilities for storage and authentication."""

from typing import Optional
from supabase import create_client, Client

from app.config.settings import settings
from app.logging.config import get_logger


logger = get_logger(__name__)


# Global Supabase clients
_supabase_client: Optional[Client] = None
_supabase_admin: Optional[Client] = None


def get_supabase_client() -> Client:
    """
    Get or create a Supabase client with anon key.
    
    This client respects Row Level Security (RLS) policies and should be used
    for client-side operations where RLS should be enforced.
    
    Returns:
        A Supabase client instance configured with the anon key.
    """
    global _supabase_client
    
    if _supabase_client is None:
        _supabase_client = create_client(
            settings.supabase_url,
            settings.supabase_anon_key
        )
        logger.info("Supabase client initialized with anon key")
    
    return _supabase_client


def get_supabase_admin() -> Client:
    """
    Get or create a Supabase client with service role key.
    
    This client bypasses Row Level Security (RLS) policies and should only be
    used for administrative operations where elevated privileges are required.
    
    Returns:
        A Supabase client instance configured with the service role key.
    """
    global _supabase_admin
    
    if _supabase_admin is None:
        _supabase_admin = create_client(
            settings.supabase_url,
            settings.supabase_service_role_key
        )
        logger.info("Supabase admin client initialized with service role key")
    
    return _supabase_admin


async def upload_file_to_storage(
    file_path: str,
    file_content: bytes,
    bucket_name: str = "documents"
) -> dict:
    """
    Upload a file to Supabase Storage.
    
    Args:
        file_path: The path where the file should be stored in the bucket.
        file_content: The binary content of the file to upload.
        bucket_name: The name of the storage bucket (default: "documents").
        
    Returns:
        A dictionary containing the upload result with path and public URL.
        
    Raises:
        Exception: If the upload fails.
    """
    client = get_supabase_admin()
    
    try:
        result = client.storage.from_(bucket_name).upload(
            path=file_path,
            file=file_content,
            file_options={"content-type": "application/octet-stream"}
        )
        
        # Get public URL
        public_url = f"{settings.supabase_url}/storage/v1/object/public/{bucket_name}/{file_path}"
        
        logger.info(f"File uploaded successfully: {file_path}")
        
        return {
            "path": file_path,
            "public_url": public_url,
            "bucket": bucket_name
        }
    except Exception as e:
        logger.error(f"Failed to upload file to Supabase Storage: {e}")
        raise


async def delete_file_from_storage(
    file_path: str,
    bucket_name: str = "documents"
) -> bool:
    """
    Delete a file from Supabase Storage.
    
    Args:
        file_path: The path of the file to delete in the bucket.
        bucket_name: The name of the storage bucket (default: "documents").
        
    Returns:
        True if deletion was successful, False otherwise.
    """
    client = get_supabase_admin()
    
    try:
        client.storage.from_(bucket_name).remove([file_path])
        logger.info(f"File deleted successfully: {file_path}")
        return True
    except Exception as e:
        logger.error(f"Failed to delete file from Supabase Storage: {e}")
        return False


async def get_file_public_url(
    file_path: str,
    bucket_name: str = "documents"
) -> str:
    """
    Get the public URL for a file in Supabase Storage.
    
    Args:
        file_path: The path of the file in the bucket.
        bucket_name: The name of the storage bucket (default: "documents").
        
    Returns:
        The public URL of the file.
    """
    client = get_supabase_client()
    
    try:
        url = client.storage.from_(bucket_name).get_public_url(file_path)
        return url
    except Exception as e:
        logger.error(f"Failed to get public URL for file: {e}")
        raise
