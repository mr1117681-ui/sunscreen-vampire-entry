# Sell Sunscreen to a Vampire

Entry for the make.fun bounty
`u-azazex-sell-sunscreen-to-a-vampire-77171bae` — write the one line
that gets a vampire to buy sunscreen.

## The line

> Your daughter's Saturday soccer game kicks off at noon — one bottle
> of SPF 50 and you're on the sideline cheering, not bursting into flames.

140 characters, 142 bytes. A vampire dad, a Saturday noon kickoff, and
the one reason he'd actually buy the bottle: to watch his daughter play
without bursting into flames on the sideline.

## How it works

`main.ts` writes that single line, byte-exactly and with no trailing
newline, to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It
refuses to write a line outside the gate's 1–199 character range.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Requires Node 22.18+ (TypeScript runs as-is).
