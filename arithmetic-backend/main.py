from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# Enable CORS so React can access the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:3000",
    "http://127.0.0.1:3000"
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request model
class Numbers(BaseModel):
    num1: int
    num2: int

# API Endpoint
@app.post("/add")
def add_numbers(data: Numbers):
    result = data.num1 + data.num2
    return {"result": result}