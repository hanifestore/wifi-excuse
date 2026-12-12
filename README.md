# Wi-Fi Excuse

Entry for the make.fun bounty "The Funniest One-Line Excuse Your Wi-Fi Gave
for Dropping".

`main.ts` (Node 22+, no dependencies) writes one line — the router's own
excuse for dropping the connection — to `/output/entry.txt`, after
self-checking the gate: UTF-8, 1–200 characters, a single line, no links.
It then reads the file back and verifies it byte-for-byte.

Run it with:

```sh
node main.ts
```
