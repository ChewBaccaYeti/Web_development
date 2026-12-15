#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
repository_root="$(cd -- "$script_dir/.." && pwd)"
cd "$repository_root"

source "$repository_root/venv.sh"

if [[ ! -t 0 || ! -t 1 ]]; then
    printf 'Run `npm run venv` from an interactive terminal.\n' >&2
    exit 1
fi

export PS1='(venv311) \w \$ '
exec /bin/bash --noprofile --norc -i
