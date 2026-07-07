from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from database import get_db
import models
import schemas
import auth

router = APIRouter(prefix="/contact", tags=["Contact Messages"])

@router.post("", response_model=schemas.ContactMessageResponse)
def submit_contact_message(msg_in: schemas.ContactMessageCreate, db: Session = Depends(get_db)):
    db_msg = models.ContactMessage(**msg_in.model_dump())
    db.add(db_msg)
    db.commit()
    db.refresh(db_msg)
    print(f"[CONTACT MESSAGE] Received message from {db_msg.name} ({db_msg.email}): {db_msg.subject}")
    return db_msg

@router.get("", response_model=List[schemas.ContactMessageResponse])
def get_contact_messages(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    return db.query(models.ContactMessage).order_by(models.ContactMessage.created_at.desc()).all()
