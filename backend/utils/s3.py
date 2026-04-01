"""
S3 utility functions.
All file access goes through pre-signed URLs — bucket is never public.
"""
import uuid
import logging
from datetime import datetime
from django.conf import settings

logger = logging.getLogger(__name__)


def get_s3_client():
    import boto3
    return boto3.client(
        's3',
        aws_access_key_id=settings.AWS_ACCESS_KEY_ID,
        aws_secret_access_key=settings.AWS_SECRET_ACCESS_KEY,
        region_name=settings.AWS_S3_REGION_NAME,
    )


def generate_presigned_url(s3_key: str, expiry: int = None) -> str | None:
    """Generate a pre-signed GET URL for reading a file from S3."""
    if not s3_key:
        return None
    if not settings.AWS_ACCESS_KEY_ID:
        # Dev fallback: return key as-is (for local testing without S3)
        return f'/media/{s3_key}'
    try:
        client = get_s3_client()
        url = client.generate_presigned_url(
            'get_object',
            Params={'Bucket': settings.AWS_STORAGE_BUCKET_NAME, 'Key': s3_key},
            ExpiresIn=expiry or settings.AWS_S3_PRESIGNED_URL_EXPIRY,
        )
        return url
    except Exception as e:
        logger.error(f'Failed to generate pre-signed URL for {s3_key}: {e}')
        return None


def generate_presigned_upload_url(file_extension: str, folder: str) -> dict:
    """
    Generate a pre-signed PUT URL for direct-to-S3 upload from frontend.
    Returns the S3 key and the upload URL.
    """
    now = datetime.now()
    unique_id = uuid.uuid4().hex
    s3_key = f'{folder}/{now.year}/{now.month:02d}/{unique_id}.{file_extension.lstrip(".")}'

    if not settings.AWS_ACCESS_KEY_ID:
        return {'key': s3_key, 'upload_url': None}

    try:
        client = get_s3_client()
        upload_url = client.generate_presigned_url(
            'put_object',
            Params={
                'Bucket': settings.AWS_STORAGE_BUCKET_NAME,
                'Key': s3_key,
                'ContentType': _get_content_type(file_extension),
            },
            ExpiresIn=300,  # 5 minutes to complete the upload
        )
        return {'key': s3_key, 'upload_url': upload_url}
    except Exception as e:
        logger.error(f'Failed to generate presigned upload URL: {e}')
        return {'key': s3_key, 'upload_url': None}


def _get_content_type(extension: str) -> str:
    mapping = {
        'pdf': 'application/pdf',
        'jpg': 'image/jpeg',
        'jpeg': 'image/jpeg',
        'png': 'image/png',
        'webp': 'image/webp',
        'gif': 'image/gif',
    }
    return mapping.get(extension.lower().lstrip('.'), 'application/octet-stream')
