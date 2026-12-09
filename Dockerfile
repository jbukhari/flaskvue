# Run `docker build -t <image name>`
# https://docs.docker.com/reference/dockerfile/
# https://docs.astral.sh/uv/guides/integration/docker/
# https://www.docker.com/blog/understanding-the-docker-user-instruction/
# https://docs.docker.com/build/cache/optimize/#use-cache-mounts

FROM python:3.14-slim-trixie
COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /usr/local/bin/

# Put uv-managed Python outside /root so a non-root user can traverse symlinks
ENV UV_PYTHON_INSTALL_DIR=/opt/uv/python \
    UV_COMPILE_BYTECODE=1 \
    UV_LINK_MODE=copy \
    PATH="/app/.venv/bin:$PATH"

# Create user group and user
RUN groupadd --system --gid 10001 appgroup && useradd --system --uid 10001 --gid appgroup --create-home appuser

# Install dependencies and run
WORKDIR /app
COPY pyproject.toml uv.lock ./
RUN --mount=type=cache,target=/root/.cache/uv \
    uv sync --locked --no-dev --no-install-project
COPY . .
RUN --mount=type=cache,target=/root/.cache/uv \
    uv sync --locked --no-dev \
 && chown -R appuser:appgroup /app 
USER appuser
EXPOSE 5001
ENV PYTHONPATH=src
CMD ["uv", "run", "gunicorn", "--bind", "0.0.0.0:5001", "--workers", "2", "flaskvue.app:APP"]
