import yfinance as yf


def get_stock_price(symbol, exchange="NSE"):

    symbol = symbol.strip().upper()
    exchange = exchange.strip().upper()

    if exchange == "NSE":
        ticker = symbol + ".NS"
    elif exchange == "BSE":
        ticker = symbol + ".BO"
    else:
        raise ValueError("Unsupported exchange")

    stock = yf.Ticker(ticker)

    history = stock.history(
        period="5d",
        interval="1d",
        auto_adjust=False
    )

    history = history.dropna(subset=["Close"])

    if len(history) < 2:
        raise ValueError("Insufficient stock price data")

    latest = history.iloc[-1]
    previous = history.iloc[-2]

    current_price = float(latest["Close"])
    previous_close = float(previous["Close"])

    if previous_close <= 0:
        raise ValueError("Invalid previous closing price")

    change = current_price - previous_close
    change_percent = (change / previous_close) * 100

    return {
        "symbol": symbol,
        "exchange": exchange,
        "price": round(current_price, 2),
        "previous_close": round(previous_close, 2),
        "change": round(change, 2),
        "change_percent": round(change_percent, 2),
        "day_high": round(float(latest["High"]), 2),
        "day_low": round(float(latest["Low"]), 2),
        "volume": int(latest["Volume"]),
        "trading_date": history.index[-1].date().isoformat(),
        "source": "Yahoo Finance",
        "data_type": "latest_available_daily_data"
    }