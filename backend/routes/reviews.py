from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from database import get_db
import models
import schemas
import auth

router = APIRouter(prefix="/reviews", tags=["Reviews"])

@router.post("", response_model=schemas.ReviewResponse)
def submit_review(review_in: schemas.ReviewCreate, db: Session = Depends(get_db)):
    db_review = models.Review(**review_in.model_dump())
    db.add(db_review)
    db.commit()
    db.refresh(db_review)
    return db_review

@router.get("", response_model=List[schemas.ReviewResponse])
def get_approved_reviews(
    featured_only: Optional[bool] = None,
    db: Session = Depends(get_db)
):
    query = db.query(models.Review).filter(models.Review.is_approved == True)
    if featured_only is not None:
        query = query.filter(models.Review.is_featured == featured_only)
    return query.order_by(models.Review.created_at.desc()).all()

@router.get("/admin", response_model=List[schemas.ReviewResponse])
def get_all_reviews_for_admin(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    return db.query(models.Review).order_by(models.Review.created_at.desc()).all()

@router.put("/{review_id}", response_model=schemas.ReviewResponse)
def moderate_review(
    review_id: int,
    moderation: schemas.ReviewModerate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    db_review = db.query(models.Review).filter(models.Review.id == review_id).first()
    if not db_review:
        raise HTTPException(status_code=404, detail="Review not found")
    
    if moderation.is_approved is not None:
        db_review.is_approved = moderation.is_approved
    if moderation.is_featured is not None:
        db_review.is_featured = moderation.is_featured
        
    db.commit()
    db.refresh(db_review)
    return db_review

@router.delete("/{review_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_review(
    review_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    db_review = db.query(models.Review).filter(models.Review.id == review_id).first()
    if not db_review:
        raise HTTPException(status_code=404, detail="Review not found")
    db.delete(db_review)
    db.commit()
    return None
