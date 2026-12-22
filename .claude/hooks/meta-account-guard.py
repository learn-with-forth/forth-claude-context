#!/usr/bin/env python3
"""PreToolUse guard for the Meta Ads MCP.

Blocks any Meta MCP call that names an ad account or business other than
Forth's. Calls without account or business arguments (e.g. listing accounts)
pass through. Exit code 2 blocks the call and shows stderr to Claude.
"""
import json
import sys

FORTH_AD_ACCOUNT = "4065764970396785"  # Forth ADS Account
FORTH_BUSINESS = "1699564795023088"    # Forth | Tutoring & College Prep

ACCOUNT_KEYS = {"ad_account_id", "ad_account_ids", "account_id", "account_ids"}
BUSINESS_KEYS = {"business_id", "business_ids"}


def norm(value):
    return str(value).strip().removeprefix("act_")


def values(v):
    if isinstance(v, (list, tuple)):
        for item in v:
            yield from values(item)
    elif isinstance(v, str) and v.strip().startswith("["):
        try:
            yield from values(json.loads(v))
        except ValueError:
            yield v
    elif v not in (None, ""):
        yield v


def walk(obj, found):
    if isinstance(obj, dict):
        for key, val in obj.items():
            if key in ACCOUNT_KEYS:
                found.extend(("account", norm(x)) for x in values(val))
            elif key in BUSINESS_KEYS:
                found.extend(("business", norm(x)) for x in values(val))
            else:
                walk(val, found)
    elif isinstance(obj, list):
        for item in obj:
            walk(item, found)


def main():
    try:
        event = json.load(sys.stdin)
    except ValueError:
        print("meta-account-guard: could not parse hook input; blocking.", file=sys.stderr)
        return 2

    found = []
    walk(event.get("tool_input", {}), found)
    allowed = {"account": FORTH_AD_ACCOUNT, "business": FORTH_BUSINESS}
    bad = [(kind, val) for kind, val in found if val != allowed[kind]]
    if bad:
        kinds = " and ".join(sorted({"ad account" if k == "account" else k for k, _ in bad}))
        print(
            f"Blocked by meta-account-guard: this call targets an {kinds} that is not Forth's. "
            f"Only ad account {FORTH_AD_ACCOUNT} and business {FORTH_BUSINESS} are allowed.",
            file=sys.stderr,
        )
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
