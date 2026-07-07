from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from database import get_db
import models
import schemas
import auth

router = APIRouter(prefix="/menu", tags=["Menu"])

# --- Categories ---

@router.get("/categories", response_model=List[schemas.CategoryResponse])
def get_categories(db: Session = Depends(get_db)):
    return db.query(models.Category).all()

@router.post("/categories", response_model=schemas.CategoryResponse)
def create_category(
    category_in: schemas.CategoryCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    existing = db.query(models.Category).filter(models.Category.slug == category_in.slug).first()
    if existing:
        raise HTTPException(status_code=400, detail="Category with this slug already exists")
    db_cat = models.Category(**category_in.model_dump())
    db.add(db_cat)
    db.commit()
    db.refresh(db_cat)
    return db_cat

@router.delete("/categories/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_category(
    category_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    cat = db.query(models.Category).filter(models.Category.id == category_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Category not found")
    db.delete(cat)
    db.commit()
    return None

# --- Menu Items ---

@router.get("/items", response_model=List[schemas.MenuItemResponse])
def get_menu_items(
    category_id: Optional[int] = None,
    search: Optional[str] = None,
    is_veg: Optional[bool] = None,
    is_non_veg: Optional[bool] = None,
    is_bestseller: Optional[bool] = None,
    db: Session = Depends(get_db)
):
    query = db.query(models.MenuItem)
    if category_id is not None:
        query = query.filter(models.MenuItem.category_id == category_id)
    if is_veg is not None:
        query = query.filter(models.MenuItem.is_veg == is_veg)
    if is_non_veg is not None:
        query = query.filter(models.MenuItem.is_non_veg == is_non_veg)
    if is_bestseller is not None:
        query = query.filter(models.MenuItem.is_bestseller == is_bestseller)
    if search:
        query = query.filter(
            (models.MenuItem.name.ilike(f"%{search}%")) |
            (models.MenuItem.description.ilike(f"%{search}%"))
        )
    return query.all()

@router.post("/items", response_model=schemas.MenuItemResponse)
def create_menu_item(
    item_in: schemas.MenuItemCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    # Check if category exists
    cat = db.query(models.Category).filter(models.Category.id == item_in.category_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Category not found")
    db_item = models.MenuItem(**item_in.model_dump())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.put("/items/{item_id}", response_model=schemas.MenuItemResponse)
def update_menu_item(
    item_id: int,
    item_in: schemas.MenuItemCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    db_item = db.query(models.MenuItem).filter(models.MenuItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Menu item not found")
    
    # Check if category exists
    cat = db.query(models.Category).filter(models.Category.id == item_in.category_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Category not found")
        
    for key, value in item_in.model_dump().items():
        setattr(db_item, key, value)
    
    db.commit()
    db.refresh(db_item)
    return db_item

@router.delete("/items/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_menu_item(
    item_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    db_item = db.query(models.MenuItem).filter(models.MenuItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Menu item not found")
    db.delete(db_item)
    db.commit()
    return None
