# Local checks

Run `mise run lint` from the repository root before handing off changes. See [Linting](README.md#linting) for setup and individual checks. Fix findings at their source. If a Go diagnostic is a false positive, scope `//nolint:rule` to the affected line and explain why it is safe.

For changes to Go code or published content, also run the backend checks from the repository root.

```sh
go -C app/server test ./...
go -C app/server vet ./...
go -C app/server run . validate -content-dir ../content
```
