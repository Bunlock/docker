# NestJS and PostgreSQL reference stack

This small application exists to make Docker behavior observable. It is not a
business-application template and does not implement the final project's user
authentication requirement.

## Architecture

- `proxy`: Nginx publishes one host port and routes to two explicit API services.
- `api-one` and `api-two`: the same non-root NestJS image with different
  `SERVER_ID` values.
- `postgres`: internal-only PostgreSQL with a named volume.
- `migrate`: one-shot schema job. APIs start only after it succeeds.

Both APIs write to and read from the same `visits` table. Recreating the APIs
therefore demonstrates the distinction between disposable compute and durable
database state.

## Start

```bash
cp .env.example .env
docker compose config --quiet
docker compose up --build --wait
```

If host port 8080 is already owned, change only `HTTP_PORT` in `.env` and use the
same value in requests.

## Verify

```bash
./scripts/smoke-test.sh
curl --fail http://localhost:8080/server-1/health
curl --fail http://localhost:8080/server-2/health
curl --fail http://localhost:8080/server-1/visits
docker compose ps
```

The smoke test adds two rows on every run. It verifies both instance identities
and proves both services read the same ordered result. It does not prove
production availability, backup recovery, or vulnerability absence.

## Inspect

```bash
docker compose images
docker compose logs migrate api-one api-two
docker compose exec api-one id
docker inspect advanced-docker-api-one --format \
  'readonly={{.HostConfig.ReadonlyRootfs}} capdrop={{json .HostConfig.CapDrop}}'
docker network inspect advanced-docker-backend
docker volume inspect advanced-docker-postgres-data
```

PostgreSQL is not published to the host. API containers connect to
`postgres:5432` on the internal backend network. Nginx connects to the APIs on
the frontend network.

## Persistence experiment

```bash
./scripts/smoke-test.sh
docker compose up -d --force-recreate api-one api-two
curl --fail http://localhost:8080/server-1/visits
```

The visit rows remain because API writable layers do not own them.

## Configuration and secrets

`.env.example` contains disposable classroom defaults. `.env` is ignored. An
environment variable is still visible to sufficiently privileged inspection,
so this local teaching mechanism is not presented as a production secret
manager. Production deployment must inject credentials from its protected
runtime secret facility.

## Stop and cleanup

Stop containers while preserving PostgreSQL data:

```bash
docker compose down
```

Delete all confirmed-disposable course data:

```bash
docker compose down --volumes
```

The second command removes `advanced-docker-postgres-data`. It is intentionally
destructive and should never be a reflexive troubleshooting step.

## Troubleshooting order

```bash
docker compose config
docker compose ps
docker compose logs --since 5m
docker compose exec proxy getent hosts api-one
docker inspect advanced-docker-api-one
```

Capture the state and exit code before replacing a failing container. If a
failure is caused by an unavailable registry or package source, distinguish
that environmental failure from Dockerfile correctness.

