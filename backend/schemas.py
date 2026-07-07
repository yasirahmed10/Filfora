from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
import datetime

# User Schemas
class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None
    role: Optional[str] = "admin"

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    id: int
    created_at: datetime.datetime

    class Config:
        from_attributes = True

# Token Schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# Category Schemas
class CategoryBase(BaseModel):
    name: str
    description: Optional[str] = None
    slug: str

class CategoryCreate(CategoryBase):
    pass

class CategoryResponse(CategoryBase):
    id: int

    class Config:
        from_attributes = True

# MenuItem Schemas
class MenuItemBase(BaseModel):
    category_id: int
    name: str
    description: Optional[str] = None
    price: float
    image_url: Optional[str] = None
    is_veg: Optional[bool] = True
    is_non_veg: Optional[bool] = False
    is_bestseller: Optional[bool] = False
    spice_level: Optional[int] = 0
    is_available: Optional[bool] = True

class MenuItemCreate(MenuItemBase):
    pass

class MenuItemResponse(MenuItemBase):
    id: int

    class Config:
        from_attributes = True

# Reservation Schemas
class ReservationBase(BaseModel):
    name: str
    phone: str
    email: EmailStr
    guests: int = Field(..., ge=1)
    date: str
    time: str
    special_requests: Optional[str] = None

class ReservationCreate(ReservationBase):
    pass

class ReservationStatusUpdate(BaseModel):
    status: str # pending, accepted, rejected, completed

class ReservationResponse(ReservationBase):
    id: int
    status: str
    created_at: datetime.datetime

    class Config:
        from_attributes = True

# Review Schemas
class ReviewBase(BaseModel):
    name: str
    rating: int = Field(..., ge=1, le=5)
    comment: str

class ReviewCreate(ReviewBase):
    pass

class ReviewModerate(BaseModel):
    is_approved: Optional[bool] = None
    is_featured: Optional[bool] = None

class ReviewResponse(ReviewBase):
    id: int
    is_approved: bool
    is_featured: bool
    created_at: datetime.datetime

    class Config:
        from_attributes = True

# GalleryItem Schemas
class GalleryItemBase(BaseModel):
    title: Optional[str] = None
    category: str # food, interior, seating, events
    media_url: str
    media_type: Optional[str] = "image"

class GalleryItemCreate(GalleryItemBase):
    pass

class GalleryItemResponse(GalleryItemBase):
    id: int
    created_at: datetime.datetime

    class Config:
        from_attributes = True

# Offer Schemas
class OfferBase(BaseModel):
    title: str
    description: Optional[str] = None
    code: str
    discount_percentage: int = Field(..., ge=1, le=100)
    active_until: Optional[str] = None

class OfferCreate(OfferBase):
    pass

class OfferResponse(OfferBase):
    id: int
    created_at: datetime.datetime

    class Config:
        from_attributes = True

# ContactMessage Schemas
class ContactMessageBase(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

class ContactMessageCreate(ContactMessageBase):
    pass

class ContactMessageResponse(ContactMessageBase):
    id: int
    created_at: datetime.datetime

    class Config:
        from_attributes = True
