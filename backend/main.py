import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List


class ToDo(BaseModel):
    name: str

class ToDos(BaseModel):
    todos: List[ToDo]

app = FastAPI()

origins = [
    "http://localhost:5174"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

memory_db = {"todos": []}

@app.get("/todos", response_model=ToDos)
def get_todos():
    return ToDos(todos=memory_db["todos"])

@app.post("/todos")
def add_todo(todo: ToDo):
    memory_db["todos"].append(todo)
    return todo

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)