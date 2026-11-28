# ZoodPaz

An interactive talk where we build a programming language together.

We don't write a compiler. We make the design decisions that shape a language and talk about their trade-offs, and why real languages chose differently. The audience votes, and a live preview shows an example program written in the language as it grows.

**ZoodPaz** (زودپز) means pressure cooker: pick your ingredients, close the lid, and cook up a language.

![ZoodPaz during the talk](app/doc/screenshot.png)

## Run

Needs Node.js 22.12 or newer.

```sh
make dev      # start the app
make build    # one file, app/dist/index.html: open it anywhere, offline
make check    # type-check
make help     # all targets
```
