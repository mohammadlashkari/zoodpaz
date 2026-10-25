
### Idea:
We're going to create a new programming language from scratch. We won't write a compiler or implement an interpreter. Instead, we'll make the design decisions that define how our language looks, behaves, and works internally.
Like building a character in video games every decision changes the language they're creating, just like choosing abilities, appearance, and attributes when building a video game character.

### Goals:
    - Its be interactive and fun so people participate
    - People learn new concepts and discovering why programming languages make different trade-offs


### Levels:
0. Character: Who are we?
    - name
    - file extension
    - mascot

    Script:
    - Mojo accepts .🔥 as a file extension
    - Go: gopher. Rust: Ferris the crab (unofficial). Java: Duke. PHP: an elephant. Lisp: an alien


1. Syntax & Appearance: How does it look?
    - Function: 
        - fn Rust/Zig 
        - func Go/Swift 
        - function JS/Lua/PHP 
        - def Python/Ruby 
        - fun Kotlin 
        - none like C's int add()

    - If: 
        - if (x > 0) C/JS
        - if x > 0   Go/Rust

    - Loops: 
        - C-style for(;;)
        - for i in 0..n
        - range(n)
        - Go has only for, no while
        - with our without parentheses

    - Block syntax: 
        - {}
        - then...end
        - Indentation Python

    - Statement endings
        - semicolons or no

    - Variable declarations: 
        - x = 
        - let x =
        - var x =

    - Mutable by default?
        - let mut Rust
        - const let JS

    - Comments: 
        - //
        - \#
        - \-- 

    - naming:
        - snake_case
        - camelCase


    - First array index: 
        - 0
        - 1 Lua, Julia, R and MATLAB

        Script:
        - Dijkstra's 1982 note "Why numbering should start at zero.


2. Intelligence & Personality: How does it think about data?
    - Static or dynamic typing?

        Script:
        - show Blue/Red pill image
        - static:
            - Types are checked at compile time, so many type errors can be caught before program runs.
            - A variable's type cannot change during execution.
        - dynamic:
            - Types are checked at runtime, so some type errors only appear while the program runs.
            - A variable can refer to values of different types during execution.
            
            x = "hello"
            y = "world"
            x = 3

            x + y // Runtime TypeError

            var x string = "hello"
            var y string = "world"
            x = 3 // Compile-time error

        - type inference + syntactic sugar
            
            var x int32 = 13  -> x := 13
            let y: i32 = 42 -> let y = 42

    - How rich should the type system be?
        - Strings: what does len("👍") return?
        - script:
        ```
        i8, i32, i64, int8, int32, int64 
        char, String, str
        lists, sets, arrays
        ```

    - Conversions?
        - script:
            ```
            - explicit vs implicit
            ```

    
3. Powers & Abilities: What can it do?
    - First-class functions and closures
    - Is everything an expression? (if/for)
    - Enums, sum types and pattern matching
    - Error handling: exceptions vs error values vs Result


5. Final Build: What did we become?
    - Display the final language and write a small example in the language.

### UI
- Feel like a character creating game
- Clickable choices
- Persistent decisions across chapters
- Live syntax preview
- Stat bar
- Each option card shows which real languages chose it, plus a bit of trivia


### Script:
- Ok now which AI can build anything so lets build our programming language
- Every decision js made, make opposite


### TODO and Notes:
Concept list should decide to add or no:
- garbage collection or manual or ownership
- composition vs inheritance
- enums
- oop
