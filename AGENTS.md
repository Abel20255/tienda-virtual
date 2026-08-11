# AGENTS.md

## Project

- Rust binary crate named `store`
- Entry point: `src/main.rs`
- Manifest: `Cargo.toml`

## Common commands

- Build: `cargo build`
- Run: `cargo run`
- Test: `cargo test`
- Format: `cargo fmt`
- Lint: `cargo clippy --all-targets --all-features -- -D warnings`

## Working conventions

- Keep changes scoped and minimal.
- Prefer standard library solutions unless a new dependency is justified.
- If adding dependencies, update `Cargo.toml` intentionally and keep the set small.
- Preserve a clean `cargo fmt` result.
- Do not leave compiler or clippy warnings behind.

## Current state

- The repository is currently a minimal starter program that prints `Hello, world!`.
