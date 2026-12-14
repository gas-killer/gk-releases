# gk-releases

The Gas Killer `gk` toolchain installer and its prebuilt binaries.

```sh
curl -fsSL https://gaskiller.xyz/bash | sh
```

`gaskiller.xyz/bash` redirects to [`install-gk.sh`](install-gk.sh) in this repo. The script installs into `~/.gk` (or `$GK_HOME`):

- `bin/gk-run`: the guest executor sidecar, from the newest `gk-run-*` release here, checked against its `SHA256SUMS`
- `bin/gk-anvil`: anvil with the gkvm precompile, when the release has it
- `bin/gk`: the `gk` command, which runs the tools from [solidity-sdk](https://github.com/gas-killer/solidity-sdk) in your forge project

It also pulls the `ghcr.io/gas-killer/gk-toolchain` image if Docker is installed, and adds `~/.gk/bin` to your `PATH`. See the top of `install-gk.sh` for the environment variables it reads.

Prebuilt for x86_64 Linux, aarch64 Linux and arm64 macOS.

## Releases

Each `gk-run-*` release has `gk-run-<target>.tar.gz`, `gk-anvil-<target>.tar.gz` and `SHA256SUMS`. They are built and published by the `gk-run release` workflow in gas-killer/gas-analyzer. This repo holds no source code; the source archives GitHub attaches to each release contain only this repo's files.

## npm: `npx gas-killer`

[`packages/npx-gk`](packages/npx-gk) is the [`gas-killer`](https://www.npmjs.com/package/gas-killer) npm package: `npx gas-killer <args>` runs this installer on first use, then `gk`. Pushing a `gk-npm-v<version>` tag stages a new version with npm trusted publishing (see [`npm-publish.yml`](.github/workflows/npm-publish.yml)); it goes live only after a maintainer runs `npm stage approve`.

The package downloads `install-gk.sh` straight from this repo's `main`. `curl -fsSL https://gaskiller.xyz/bash | sh` gets the same file through a redirect served by the Gas Killer website, so that route also depends on the site's deploys.

Only repo admins can create `gk-run-*` and `gk-npm-v*` tags, and `main` takes changes only through pull requests.

## License

[LICENSE-PEER-PRODUCTION](LICENSE-PEER-PRODUCTION), the same license as the source, except `packages/npx-gk`, whose `package.json` declares `AGPL-3.0-only`.
