# Run `docker build -t <image name>`
# Info: https://docs.docker.com/reference/dockerfile/

FROM python:slim
COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/
COPY . .
RUN uv sync --locked
EXPOSE 5001
ENV PYTHONPATH=src
CMD ["uv", "run", "gunicorn", "--bind", "0.0.0.0:5001", "--workers", "1", "flaskvue.app:APP"]
