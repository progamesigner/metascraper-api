# metascraper-api

A simple API server for [metascraper](https://github.com/microlinkhq/metascraper).

## Docker

```bash
docker pull ghcr.io/progamesigner/metascraper-api:latest
```

Each push to `main` publishes only `sha-<short>`, using the first seven characters of the commit SHA.
Git tag `v1.2.3` must match the package version and a successful `main` publish for the same commit.
The release promotes that existing image digest to `1.2.3`, `1.2`, `1`, and `latest`.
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
