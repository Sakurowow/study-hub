---
name: jack2-java-assessment
description: >-
  Use when designing, debugging, or calibrating Java exercises, mock exams (Probe-Testate),
  linter rules, or automated evaluation pipelines for HSRW JACK 2 (VS Code JACK extension, JDK 8).
---

# JACK 2 Java Assessment & Calibration Guide

## 1. Sequential 4-Phase JACK 2 Pipeline (Early Abort = 0 Points)
1. **Phase 1 — Structural / Static Check**:
   - Exact class name & **no unexpected `package ...;` declaration** (VS Code extension uploads raw `.java` files).
   - Exact `public` method signature (name, return type, parameter order & types).
   - **Strict Java 8 (JDK 1.8) rule**: Reject Java 9+ features (`var`, `List.of/Set.of/Map.of`, `switch` arrow `->`, `"""` text blocks, `record`).
   - Blacklist: `System.exit(...)`, `ArrayList` when raw arrays are required, duplicate `new Scanner(System.in)`.
   - Failure aborts immediately with **0 points**.
2. **Phase 2 — Compilation**:
   - Standard JDK 8 libraries only (`java.util.*`, `java.lang.*`, `java.math.*`, `java.io.*`).
   - **Encoding trap (Windows Cp1252 vs. Linux UTF-8)**: Avoid German umlauts (`ä, ö, ü, ß`) in code and comments (`unmappable character for encoding`).
   - Failure aborts immediately with **0 points**.
3. **Phase 3 — Dynamic Sandbox Execution & All-or-Nothing Blocks**:
   - Weighted test blocks: **Standard (50%)**, **Edge Cases (30%)**, **Complex/Main (20%)**.
   - **All-or-Nothing per block**: 1 failing test in a block yields 0% for that block.
   - Strict separation between **`return` value** and **`System.out.println`** (never print inside pure return methods).
   - Hard timeout guard (2000–5000 ms) for infinite loops; test edge cases (`0`, `-1`, `""`, `null`, empty arrays).
4. **Phase 4 — Checkstyle & Metrics (Advisory)**:
   - Nesting depth, cyclomatic complexity, line length, CamelCase, `Scanner.close()`.

## 2. Real Java / Scanner Traps Confirmed in Live Testats
- **`Scanner` has NO `nextChar()`**: Always read a `String` first and extract the char via `String s = sc.next(); char c = s.charAt(0);` (or `sc.next().charAt(0)`).
- **Buffer trap**: After `sc.nextInt()`/`sc.nextDouble()`, consume the trailing newline with `sc.nextLine()` before reading a full line.
- **`char` arithmetic in JS sandboxes**: `'c' - 'a'` must compute `charCodeAt(0)` difference (`2`), not JS `NaN`.
- **`return String` vs. `void`**: Even ASCII/pyramid pattern tasks in JACK 2 frequently require `return String` with `\n` (easier for JUnit `assertEquals`) rather than `void` + `println`.
- **Submission strategy**: With unlimited attempts, JACK 2 often counts the **last** submission, not the best — never break a 100% submission with experimental edits.

## 3. Calibrated A/B 4-Slot Testat Pattern (HSRW SOOP)
JACK 2 Testat versions A & B test the same 4 algorithmic slots with mirrored operations/directions:
- **Testat 2**: (1) Power sum $\sum i^k$ (`i^2` vs `i^4`), (2) First & last digit (`+` vs `*`), (3) Hollow pyramid as `return String` (inverted vs right-aligned), (4) Character scan in text (count vs last index `-1`).
- **Testat 3**: (1) 1D array search/position (first vs last `-1`), (2) 1D array order check (ascending vs descending), (3) 2D matrix aggregation (max-sum row vs column/border/diagonal), (4) Compact recursion (digit sum / factorial vs power $a^b$).
- **Testat 4**: (1) Encapsulated base class, (2) Subclass with `extends` & `super(...)`, (3) Raw object array management (`ArrayList` forbidden), (4) `toString()` & edge-case guards (`null`, full capacity).

## 4. Verified Real Testat II Group A (WS 26/27) Calibration Findings
- **Slot 1 (`berechneSumme(int n)`)**: Inclusive `1..n` square sum (`5 -> 55`, `74 -> 137825`, `38 -> 19019`, edge `0 -> 0`, `1 -> 1`). Pure `return int`, no `println`.
- **Slot 2 (`summeErsteLetzte(int n)`)**: Single-digit wording trap: for `n = 5`, both first and last digit are `5`, so `5 + 5 = 10` (`5839 -> 14`, `392 -> 5`, edge `0 -> 0`).
- **Slot 3 (`dreieck(int hoehe)`)**: Inverted, centered, hollow star triangle as `return String` (not `void` + `println`). Visible-space (`␣`) tables imply: left-indent only, **NO trailing spaces** after the last `*`, and **NO trailing `\n`** after the final line (`3 -> "*****\n * *\n  *"`).
- **Slot 4 (`wieOftBuchstabe(String text, char buchstabe)`)**: `char` parameter compared with `==` (not `.equals()`), `text.length()` (with parentheses) and `i < text.length()` (`("hallo",'a') -> 1`, `("sonne",'b') -> 0`, `("keks",'k') -> 2`, `("",'x') -> 0`).
