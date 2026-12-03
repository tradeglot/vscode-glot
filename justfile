# One command an agent runs before reporting done. Other base: just BASE=origin/dev check
set shell := ["bash", "-euo", "pipefail", "-c"]

BASE := env_var_or_default("BASE", "origin/main")

check: fmt lint typecheck test-changed hygiene

fmt:
    @pnpm -s prettier --check --log-level warn .

lint:
    @pnpm -s eslint --quiet .

typecheck:
    @pnpm -s typecheck 2>&1 | grep -E "error" || true

test-changed:
    @pnpm -s test 2>&1 | tail -n 30

hygiene:
    @python3 scripts/check_repo_hygiene.py
    @if [ -f scripts/check_public.py ]; then python3 scripts/check_public.py | tail -n 20; fi

test-all:
    @pnpm -s -r test
