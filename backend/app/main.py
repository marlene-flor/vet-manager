from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.database import engine, Base
from .routers import pets

Base.metadata.create_all(bind=engine)

app = FastAPI(title="VetManager Pro - Clean Architecture")

# --- CONFIGURACIÓN CORS ---
origins = [
    "http://localhost",
    "http://localhost:5173", 
    "http://localhost:3000", 
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins, 
    allow_credentials=True,
    allow_methods=["*"],   
    allow_headers=["*"],
)

app.include_router(pets.router)

@app.get("/")
def root():
    return {"message": "VetManager Pro API is running 🐾"}