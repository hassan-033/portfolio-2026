from fastapi import FastAPI
from app.routers import tools
from app.database import engine, Base
import sqlalchemy

# Create the database tables if they don't exist
# We wrap this in a try/except because we are likely testing without a live db on 'host.docker.internal'
try:
    Base.metadata.create_all(bind=engine)
except sqlalchemy.exc.OperationalError:
    print("Warning: Could not connect to the database to create tables. This is expected if the DB is not running.")

app = FastAPI(
    title="Fleet AI Agent Bridge",
    description="An API bridge that provides strict function-calling tools for the Dify Orchestrator to query the fleet database with zero hallucination.",
    version="1.0.0"
)

app.include_router(tools.router)

@app.get("/health")
def health_check():
    return {"status": "healthy"}
