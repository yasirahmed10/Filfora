from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from database import get_db
import models
import schemas
import auth

router = APIRouter(prefix="/offers", tags=["Offers"])

@router.get("", response_model=List[schemas.OfferResponse])
def get_offers(db: Session = Depends(get_db)):
    return db.query(models.Offer).all()

@router.post("", response_model=schemas.OfferResponse)
def create_offer(
    offer_in: schemas.OfferCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    existing = db.query(models.Offer).filter(models.Offer.code == offer_in.code).first()
    if existing:
        raise HTTPException(status_code=400, detail="An offer with this code already exists")
    db_offer = models.Offer(**offer_in.model_dump())
    db.add(db_offer)
    db.commit()
    db.refresh(db_offer)
    return db_offer

@router.delete("/{offer_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_offer(
    offer_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    offer = db.query(models.Offer).filter(models.Offer.id == offer_id).first()
    if not offer:
        raise HTTPException(status_code=404, detail="Offer not found")
    db.delete(offer)
    db.commit()
    return None
