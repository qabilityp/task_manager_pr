from schemas import TaskCreate, TaskResponse, TaskUpdate
from fastapi import APIRouter, Depends, HTTPException, Response, status
from sqlalchemy.ext.asyncio import AsyncSession
from models import Tasks
from sqlalchemy.future import select
from database import get_db


router = APIRouter(prefix="/tasks", tags=["Tasks"])


@router.post('/', response_model=TaskResponse)
async def create_task(task_data: TaskCreate, db: AsyncSession = Depends(get_db)):
    title = task_data.title
    description = task_data.description

    new_task = Tasks(
        title=title,
        description=description,
        completed=False
    )

    db.add(new_task)
    await db.commit()
    await db.refresh(new_task)

    return new_task


@router.get('/', response_model=list[TaskResponse])
async def get_list_of_tasks(db: AsyncSession = Depends(get_db)):
    query = select(Tasks)

    result = await db.execute(query)

    tasks = result.scalars().all()

    return tasks


@router.get('/{id}', response_model=TaskResponse)
async def get_specific_task(id: int, db: AsyncSession = Depends(get_db)):

    query = select(Tasks).where(Tasks.id == id)

    result = await db.execute(query)

    task = result.scalar_one_or_none()

    if task is None:
        raise HTTPException(status_code=404, detail='Task not found')

    return task


@router.patch('/{id}', response_model=TaskResponse)
async def change_task(id: int, update_item: TaskUpdate, db: AsyncSession = Depends(get_db)):

    query = select(Tasks).where(Tasks.id == id)

    result = await db.execute(query)

    task = result.scalar_one_or_none()

    if task is None:
        raise HTTPException(status_code=404, detail='Task not found')

    update_task = update_item.model_dump(exclude_unset=True)

    for key, value in update_task.items():
        setattr(task, key, value)

    await db.commit()

    await db.refresh(task)

    return task


@router.delete('/{id}', response_model=TaskResponse)
async def delete_task(id: int, db: AsyncSession = Depends(get_db)):

    query = select(Tasks).where(Tasks.id == id)

    result = await db.execute(query)

    task = result.scalar_one_or_none()

    if task is None:
        raise HTTPException(status_code=404, detail='Task not found')

    await db.delete(task)

    await db.commit()

    return Response(status_code=status.HTTP_204_NO_CONTENT)

