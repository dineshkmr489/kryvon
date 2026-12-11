# Multi-stage Dockerfile for Kryvon Rust Backend + Website (On-Premises / AWS / Azure / GCP)
FROM rust:1.82-slim AS builder
WORKDIR /app/backend
COPY backend/Cargo.toml ./
RUN mkdir src && echo "fn main() {}" > src/main.rs && cargo build --release && rm -rf src
COPY backend/src ./src
RUN touch src/main.rs && cargo build --release

FROM debian:bookworm-slim
WORKDIR /app
COPY --from=builder /app/backend/target/release/kryvon-server /usr/local/bin/kryvon-server
COPY *.html styles.css *.js robots.txt sitemap.xml manifest.webmanifest ./
COPY assets ./assets
ENV KRYVON_PORT=8080
ENV KRYVON_STATIC_DIR=/app
ENV KRYVON_DATA_DIR=/app/data
EXPOSE 8080
CMD ["kryvon-server"]
