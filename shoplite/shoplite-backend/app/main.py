from fastapi import FastAPI

from app.routers import products

app = FastAPI(title="Shoplite API")

app.include_router(products.router)


@app.get("/health")
def health_check():
    return {"status": "ok"}
