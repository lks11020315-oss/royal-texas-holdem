FROM python:3.12-slim

WORKDIR /app
COPY index.html styles.css game.js server.py holdem_server_engine.py ./

ENV PORT=8765
EXPOSE 8765

CMD ["python", "server.py"]
