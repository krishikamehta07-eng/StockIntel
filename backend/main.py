import re

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from market_data import get_stock_price

app = FastAPI(
    title="StockIntel API",
    description="AI-powered stock market intelligence platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
def home():
    return {
        "message": "StockIntel API is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


@app.get("/stocks/{symbol}")
def stock_price(symbol: str, exchange: str = "NSE"):

    symbol = symbol.strip().upper()
    exchange = exchange.strip().upper()

    if exchange not in ["NSE", "BSE"]:
        raise HTTPException(
            status_code=400,
            detail="Unsupported exchange"
        )

    if not re.fullmatch(r"[A-Z0-9&._-]{1,30}", symbol):
        raise HTTPException(
            status_code=400,
            detail="Invalid stock symbol format"
        )

    try:
        return get_stock_price(symbol, exchange)

    except ValueError:
        raise HTTPException(
            status_code=404,
            detail="Insufficient data for this stock"
        )

    except Exception:
        raise HTTPException(
            status_code=503,
            detail="Market data temporarily unavailable"
        )