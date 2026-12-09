from fastapi import FastAPI 
from routers import auth, tasks
from database import engine, Base
from models import Base
from contextlib import asynccontextmanager
from fastapi.middleware.cors import CORSMiddleware


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Создание таблиц при запуске
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield


app = FastAPI(
    title="Task Manager API",
    lifespan=lifespan
)


origins = [
    "http://localhost:5173", # Стандартный порт Vite React
    "http://localhost:3000", # Стандартный порт Create React App
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],  # Разрешить все методы (GET, POST, PUT, DELETE)
    allow_headers=["*"],  # Разрешить все заголовки
)

app.include_router(auth.router)
app.include_router(tasks.router)


@app.get('/')
async def read_root():
    return {"Hello": "World"}


@app.get('/items/{item_id}')
async def read_item(item_id: int, q:str | None = None):
    return {'item_id': item_id, 'q': q}

