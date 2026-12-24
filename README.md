[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/upinhuy/whitespace-squeezer-20261224/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/upinhuy/whitespace-squeezer-20261224/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

# Whitespace Squeezer: fastest Node 22 normalizer

Entry for the make.fun bounty [Whitespace Squeezer: fastest Node 22 normalizer](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36).

`main.ts` is a single byte-level pass over the input Buffer into an output
Buffer. A blank is a space (`0x20`) or a tab (`0x09`) and nothing else; a line
ends at LF (`0x0A`) and nowhere else. Every other byte — vertical tabs, form
feeds, no-break spaces and other Unicode spaces, U+2028/U+2029, the byte-order
mark — is ordinary text and is copied unchanged.

- Every run of consecutive spaces/tabs inside a line becomes one space.
- A run at the start or end of a line is removed; a line of blanks alone
  becomes an empty line.
- LFs are kept exactly as they are: no newline is added or removed, and an
  empty input produces an empty output file.
- Standard library only, no network, deterministic, no other program started.

The program reads `/input/<id>.in` (the only file in `/input`) and writes the
normalized text to `/output/<id>.out`, exiting with code 0. It reads the whole
file at once (the largest test is 8.7 MB) and squeezes it in one pass, so even
a 200,000-character run of blanks costs linear time — no regular expression
whose work grows with the square of a run's length.

## Run it

```sh
node main.ts
```

with the test file mounted at `/input/<id>.in`; the answer lands in
`/output/<id>.out`. For a local check, set `MAKEFUN_INPUT_DIR` and
`MAKEFUN_OUTPUT_DIR` to the directories holding the case instead.

Referral: https://make.fun/r/hv9zk8y5
