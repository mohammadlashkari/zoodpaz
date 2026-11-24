# ZoodPaz

## Idea
We're going to create a new programming language from scratch. We won't write a compiler or implement an interpreter. Instead, we'll make the design decisions that define how our language looks, behaves, and works internally.

It's like building a character in a video game: every decision changes the language, just like choosing appearance, attributes, and abilities changes a character.

## Goals
- Interactive and fun, so people participate
- People learn new concepts and discover why programming languages make different trade-offs

## Flow
0. Character: Who are we?
1. Syntax & Appearance: How does it look?
2. Intelligence & Personality: How does it think about data?
3. Powers & Abilities: What can it do?
4. Final Build: What did we become?

---

## Level 0

- Name
- File extension
- Mascot

**Script:**
- Mojo accepts `.🔥` as a file extension
- Go: gopher. Rust: Ferris the crab (unofficial). Java: Duke. PHP: an elephant. Lisp: an alien


---

## Level 1

### Function
- `fn`: Rust, Zig
- `func`: Go, Swift
- `function`: JS, Lua, PHP
- `def`: Python, Ruby
- `fun`: Kotlin
- none: C `int add()`

### If
- `if (x > 0)`: C, JS
- `if x > 0`: Go, Rust

### Loops
- C-style `for (i = 0; i < n; i++)`: C, Java, JS
- `for i in 0..n`: Rust, Ruby
- `for i in range(n)`: Python

### Blocks
- `{}`: C, Java, Go, Rust
- `then ... end`: Lua, Ruby
- Indentation: Python

### Statement endings
- `;`: C, Java
- No semicolons: Python, Go, Kotlin

### Variables
- `x =`: Python, Ruby (everything mutable)
- `let` / `let mut`: Rust (immutable by default)
- `const` / `let`: JS (mutable by default)
- `val` / `var`: Kotlin, Scala (pick each time)

### Comments
- `//`: C, Java, JS, Go, Rust
- `#`: Python, Ruby, Bash
- `--`: Lua, SQL, Haskell

### Naming
- `snake_case`: Python, Rust, Ruby
- `camelCase`: JS, Java

### First array index
- `0`: C, Java, Python, JS
- `1`: Lua, Julia, R, MATLAB

**Script:**
- `function` = 8 keystrokes, `fn` = 2
- Go has only `for`, no `while`
- Dijkstra's 1982 note "Why numbering should start at zero"
- hard things in CS: cache invalidation, naming things, and off-by-one errors


---

## Level 2

### Static or dynamic typing?
- Static: Go, Rust, Java
- Dynamic: Python, JS, Ruby

### Number types
- `i8, i32, i64`: Rust, Zig
- `int8, int32, int64`: Go
- `int`, `float`: Python, Ruby
- `number`: JS, Lua

### Conversions?
- Explicit: Go, Rust
- Implicit: JS, C

**Script:**
- Show red/blue pill image
- Static:
  - Types are checked at compile time, so many type errors can be caught before the program runs.
  - A variable's type cannot change during execution.
- Dynamic:
  - Types are checked at runtime, so some type errors only appear while the program runs.
  - A variable can refer to values of different types during execution.
- Example:
  ```
  x = "hello"
  y = "world"
  x = 3
  x + y // Python: runtime TypeError. JS: "3world"
  ```
  ```
  var x string = "hello"
  var y string = "world"
  x = 3 // Compile-time error
  ```
- Type inference:
  ```
  var x int32 = 13  ->  x := 13
  let y: i32 = 42   ->  let y = 42
  ```
- Strings: what does `len("👍")` return?
- JS: `"5" - 3` → `2`, `"5" + 3` → `"53"`
- `0.1 + 0.2 == 0.3` is false (IEEE 754 floats)
- JS: every number is a float; integers exact only up to 2^53


---

## Level 3

- First-class functions and closures
- Is everything an expression? (`if`/`for`)
- Enums, sum types and pattern matching
- Error handling: exceptions vs error values vs `Result`

---

## Level 4

- Display the final language and write a small example in the language

---

## UI
- Feel like a character creation game
- Clickable choices
- Persistent decisions across levels
- Live syntax preview
- Progress: percentage of the talk done
- Each option card shows which real languages chose it

## Script
- Now AI can build anything, so let's build our own programming language
- Every decision js made, make opposite

- Learning new languages make you a better programmer in your main language
- Continue ZoodPaz series and contribute

## Parking Lot
Concepts not placed in a level yet:
- Garbage collection vs manual vs ownership
- Composition vs inheritance
- OOP
- Text types: `char`, `String`, `str`
- Collections: lists, sets, arrays
