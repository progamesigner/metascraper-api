# metascraper-api

A simple API server for [metascraper](https://github.com/microlinkhq/metascraper).

## Docker

```bash
docker pull ghcr.io/progamesigner/metascraper-api:latest
```

Each push to `main` publishes only `sha-<short>`, using the first seven characters of the commit SHA.
Git tag `v1.2.3` publishes image tag `1.2.3`. Only the highest stable version updates `latest`.
The highest stable release in each series also updates `1.2` and `1`, for example.
For a release such as `0.2.1`, only `0.2` tracks the series.
Prereleases get only their exact version tag, without the leading `v`.

## Development

To install dependencies:

```bash
bun install
```

To run:

```bash
bun start
```

## License

The [MIT License](LICENSE) applies only to this project's original code. Third-party software and assets retain their own licenses.
