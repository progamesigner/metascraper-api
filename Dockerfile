FROM oven/bun:1.2.17 AS build

WORKDIR /app

RUN --mount=type=bind,source=bun.lock,target=bun.lock \
    --mount=type=bind,source=package.json,target=package.json \
    bun install

COPY . /app

ENV NODE_ENV=production

RUN bun build \
    --compile \
    --minify-syntax \
    --minify-whitespace \
    --outfile metascraper \
    --target bun \
    index.ts

FROM gcr.io/distroless/base

ARG TARGETARCH
ARG TINI_VERSION=v0.19.0

WORKDIR /app

ADD --chmod=0755 https://github.com/krallin/tini/releases/download/${TINI_VERSION}/tini-static-${TARGETARCH} /sbin/tini

COPY --from=build /app/metascraper metascraper

ENV METASCRAPER_RE2=false
ENV NODE_ENV=production

EXPOSE 3000

ENTRYPOINT ["/sbin/tini", "--", "/app/metascraper"]
