from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from database import get_db
import models
import schemas
import auth

router = APIRouter(prefix="/reservations", tags=["Reservations"])

@router.post("", response_model=schemas.ReservationResponse)
def create_reservation(reservation_in: schemas.ReservationCreate, db: Session = Depends(get_db)):
    db_res = models.Reservation(**reservation_in.model_dump())
    db.add(db_res)
    db.commit()
    db.refresh(db_res)
    # Simulate email/WhatsApp notification sending
    print(f"[NOTIFICATION] Reservation created for {db_res.name} (Phone: {db_res.phone}, Email: {db_res.email}) on {db_res.date} at {db_res.time}")
    return db_res

@router.get("", response_model=List[schemas.ReservationResponse])
def get_reservations(
    status: Optional[str] = None,
    date: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    query = db.query(models.Reservation)
    if status:
        query = query.filter(models.Reservation.status == status)
    if date:
        query = query.filter(models.Reservation.date == date)
    return query.order_by(models.Reservation.date.desc(), models.Reservation.time.desc()).all()

@router.put("/{reservation_id}", response_model=schemas.ReservationResponse)
def update_reservation_status(
    reservation_id: int,
    status_update: schemas.ReservationStatusUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    db_res = db.query(models.Reservation).filter(models.Reservation.id == reservation_id).first()
    if not db_res:
        raise HTTPException(status_code=404, detail="Reservation not found")
    
    db_res.status = status_update.status
    db.commit()
    db.refresh(db_res)
    print(f"[NOTIFICATION] Reservation {db_res.id} status updated to {db_res.status}. Alerting customer: {db_res.email}")
    return db_res
