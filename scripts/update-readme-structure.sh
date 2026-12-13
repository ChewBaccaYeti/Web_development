#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
repository_root="$(cd -- "$script_dir/.." && pwd)"
readme="$repository_root/README.md"
begin_marker='<!-- BEGIN GENERATED STRUCTURE -->'
end_marker='<!-- END GENERATED STRUCTURE -->'
tree_excludes='.git|node_modules|venv311|.venv|venv|env|__pycache__|.pytest_cache|.mypy_cache|.ruff_cache|.DS_Store|.env|.claude|.idea|.vscode|.cache|.parcel-cache|dist|build|coverage|understood.md'

if ! command -v tree >/dev/null 2>&1; then
    printf 'Error: `tree` is required. On macOS, install it with `brew install tree`.\n' >&2
    exit 1
fi

if [[ ! -f "$readme" ]]; then
    printf 'Error: README not found: %s\n' "$readme" >&2
    exit 1
fi

begin_count="$(grep -Fxc "$begin_marker" "$readme" || true)"
end_count="$(grep -Fxc "$end_marker" "$readme" || true)"
if [[ "$begin_count" != 1 || "$end_count" != 1 ]]; then
    printf 'Error: expected one generated-structure marker pair in README.md.\n' >&2
    exit 1
fi

generated_block="$(mktemp "${TMPDIR:-/tmp}/readme-structure.XXXXXX")"
trap 'rm -f "$generated_block"' EXIT

tree_command="tree -a -L 3 -I '$tree_excludes'"
{
    printf '%s\n' "$begin_marker" '' '### Root listing' '' '```text' '$ ls -l | grep -Ev " (README[.]md|understood[.]md|node_modules|venv311|venv|[.]venv|env|dist|build|coverage)$"'
    (cd "$repository_root" && ls -l | grep -Ev " (README[.]md|understood[.]md|node_modules|venv311|venv|[.]venv|env|dist|build|coverage)$")
    printf '%s\n' '```' '' '### Repository tree' '' '```text'
    printf '$ %s\n' "$tree_command"
    (cd "$repository_root" && tree -a -L 3 -I "$tree_excludes")
    printf '%s\n' '```' "$end_marker"
} > "$generated_block"

updated_readme="$(mktemp "$repository_root/.README.XXXXXX")"
trap 'rm -f "$generated_block" "$updated_readme"' EXIT

awk -v block_file="$generated_block" -v begin_marker="$begin_marker" -v end_marker="$end_marker" '
    $0 == begin_marker {
        while ((getline line < block_file) > 0) print line
        close(block_file)
        in_generated_block = 1
        next
    }
    $0 == end_marker {
        in_generated_block = 0
        next
    }
    !in_generated_block { print }
' "$readme" > "$updated_readme"

chmod 644 "$updated_readme"
mv "$updated_readme" "$readme"
printf 'Updated generated structure in README.md.\n'
