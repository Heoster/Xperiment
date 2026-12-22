FROM debian:bookworm-slim

RUN apt-get update && apt-get install -y \
    curl \
    ca-certificates \
    jq \
    nodejs \
    && rm -rf /var/lib/apt/lists/*

# Install Lightpanda
RUN curl -fsSL https://pkg.lightpanda.io/install.sh | bash
ENV PATH="/root/.local/bin:${PATH}"

WORKDIR /app
COPY server.js start.sh ./
RUN chmod +x start.sh

ENV PORT=10000
EXPOSE 10000

CMD ["./start.sh"]
