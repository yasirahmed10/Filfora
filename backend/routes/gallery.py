import os
import shutil
import uuid
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from sqlalchemy.orm import Session
from typing import List, Optional
from database import get_db
import models
import schemas
import auth

# Try importing cloudinary
try:
    import cloudinary
    import cloudinary.uploader
    CLOUDINARY_AVAILABLE = True
except ImportError:
    CLOUDINARY_AVAILABLE = False

router = APIRouter(prefix="/gallery", tags=["Gallery"])

UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "static", "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.get("", response_model=List[schemas.GalleryItemResponse])
def get_gallery_items(
    category: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(models.GalleryItem)
    if category:
        query = query.filter(models.GalleryItem.category == category)
    return query.order_by(models.GalleryItem.created_at.desc()).all()

@router.post("", response_model=schemas.GalleryItemResponse)
async def create_gallery_item(
    category: str = Form(...),
    title: Optional[str] = Form(None),
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    # Determine file type
    media_type = "image"
    if file.content_type and file.content_type.startswith("video"):
        media_type = "video"

    # Cloudinary upload or local upload
    cloudinary_cloud_name = os.getenv("CLOUDINARY_CLOUD_NAME")
    cloudinary_api_key = os.getenv("CLOUDINARY_API_KEY")
    cloudinary_api_secret = os.getenv("CLOUDINARY_API_SECRET")

    media_url = ""

    if CLOUDINARY_AVAILABLE and cloudinary_cloud_name and cloudinary_api_key and cloudinary_api_secret:
        try:
            cloudinary.config(
                cloud_name=cloudinary_cloud_name,
                api_key=cloudinary_api_key,
                api_secret=cloudinary_api_secret
            )
            # Upload to cloudinary
            result = cloudinary.uploader.upload(
                file.file,
                resource_type="auto",
                folder="filfora"
            )
            media_url = result.get("secure_url")
        except Exception as e:
            print(f"[CLOUDINARY ERROR] {e}, falling back to local file upload")
    
    if not media_url:
        # Local upload
        file_ext = os.path.splitext(file.filename)[1]
        unique_filename = f"{uuid.uuid4()}{file_ext}"
        filepath = os.path.join(UPLOAD_DIR, unique_filename)
        
        with open(filepath, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        media_url = f"/static/uploads/{unique_filename}"

    db_item = models.GalleryItem(
        title=title,
        category=category,
        media_url=media_url,
        media_type=media_type
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_gallery_item(
    item_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    db_item = db.query(models.GalleryItem).filter(models.GalleryItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Gallery item not found")
    
    # Optional: Delete file locally if it's local
    if db_item.media_url.startswith("/static/uploads/"):
        filename = db_item.media_url.split("/")[-1]
        filepath = os.path.join(UPLOAD_DIR, filename)
        if os.path.exists(filepath):
            try:
                os.remove(filepath)
            except Exception as e:
                print(f"[ERROR DELETING FILE] {e}")

    db.delete(db_item)
    db.commit()
    return None
