# Meirra SDKs

The official clients for the [Meirra API](https://api.meirra.com/developers), generated from its OpenAPI (contract 1.15.0). Every package here is generated; changes are made to the API contract, not in this repository. Issues are welcome.

| Folder | Package | Install |
|---|---|---|
| `typescript/` | npm `meirra-sdk` | `npm install meirra-sdk` |
| `cli/` | npm `meirra` | `npx meirra help` |
| `python/` | PyPI `meirra` | `pip install meirra` |
| `n8n/` | npm `n8n-nodes-meirra` (n8n community node) | n8n: Settings, Community Nodes, Install |

## Releases

A version tag (`v1.15.0`) runs `.github/workflows/release.yml`. It publishes the SDK, then the CLI, then the Python package, then the n8n node, each with a provenance statement through trusted publishing. No registry token is stored in this repository.

Source: https://github.com/MeirraTeam/meirra-sdks. Licence: MIT.
