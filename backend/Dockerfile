FROM rust:1-slim-bookworm AS build
WORKDIR /app
COPY Cargo.toml Cargo.lock* ./
COPY schedule.json ./
COPY src ./src
RUN cargo build --release

FROM debian:bookworm-slim
COPY --from=build /app/target/release/backend /usr/local/bin/backend
ENV ADDR=0.0.0.0:4000
USER nobody
CMD ["backend"]
