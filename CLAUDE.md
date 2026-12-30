# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repository is

`C:\temp\Sites\studies` is not an application. It is a collection of independent **study courses written in European Portuguese** (pt-PT, "tu" form, never "você"). Each top-level folder is one course, and each course is a set of numbered module folders (`00-Introducao`, `01-...`, ...). Every lesson is delivered as a `.docx` (full reference) plus a companion `.pptx` (visual summary). The root is a single Git repository (remote `https://github.com/AdrianoHebreu/estudos.git`, branch `main`) that holds every course; the root `.gitignore` excludes `node_modules`, `__pycache__`, `.venv`, Office lock files, `codex_studies/.qa/rendered/` and the `target/` folders and `Cargo.lock` files under `rust_studies`. There is no test suite and no linter at the root. The "build" is generating Office files.

Courses: `bun_studies`, `claude_code_studies`, `codex_studies`, `cobol_estudies`, `docker_studies`, `english_studies`, `git_studies`, `graphQL_studies`, `hebrew_studies`, `history_of_ancient_rome_studies`, `Integration_suite_studies`, `javascript_studies`, `mongodb_studies`, `physics_studies`, `python_studies`, `rust_studies`, `solution_architect_studies`, `sql_database_studies`, `stoicism_studies`, `supabase_studies`, `typescript_studies`.

## Core rule: Office files are generated, never edited by hand

The `.docx`/`.pptx` files are build outputs and are overwritten on the next generation. Change the source and regenerate. The source format differs by course:

| Course | Source of truth | Generator |
|---|---|---|
| `typescript_studies`, `javascript_studies` | `content-source/<module>/<file>.json` | `tools/build_lesson.py` |
| `graphQL_studies`, `supabase_studies`, `codex_studies`, `python_studies`, `solution_architect_studies`, `docker_studies`, `mongodb_studies`, `sql_database_studies`, `cobol_estudies`, `bun_studies`, `Integration_suite_studies`, `english_studies`, `hebrew_studies`, `stoicism_studies`, `physics_studies`, `rust_studies`, `history_of_ancient_rome_studies` | a `.md` next to the `.docx`/`.pptx` in each module folder | `tools/build_course_artifacts.py` |
| `claude_code_studies`, `git_studies` | none kept. Only `.docx`/`.pptx` exist, with no `tools/` | n/a |

Each `tools/` folder carries its own copy of `docbuilder.py`, `pptxbuilder.py` and `style.py`, copied and adapted from course to course. They are not shared, so a fix in one course does not propagate. Requires Python with `python-docx` and `python-pptx`.

## Commands

Use `python` (not `python3`). Run `export PYTHONIOENCODING=utf-8` first, or accented output breaks. Run from inside the course folder.

Markdown-based courses (graphQL, supabase, codex, python, solution_architect, docker, mongodb, sql, cobol, bun, Integration Suite, english, hebrew, stoicism, physics, rust, ancient Rome):
```
python tools/build_course_artifacts.py                  # all modules
python tools/build_course_artifacts.py --only 02,03     # selected modules (matched on the first 2 chars of the .md filename)
python tools/build_course_artifacts.py --only 02 --format docx   # or pptx
```
The generator picks up one `.md` per module folder (not `README.md`, not inside `tools/` or `node_modules`). The "A seguir" last slide is computed from the sorted file order.

JSON-based courses (typescript, javascript):
```
python tools/merge_raw.py <module>                      # merge agent-written _raw_NN.json with metadata from course_order.py
python tools/build_lesson.py --all content-source       # generate .docx + .pptx
python tools/refresh_nav.py                             # recompute the final "a seguir" slide
python tools/verify_content.py                          # automatic validation, must report zero problems
```

Other helper tools: `build_gabarito.py` (assembles the answer-key module from every lesson's exercises) and `generate_readmes.py`.

## Architecture notes that span files

- **Structure is computed, not written.** In the JSON courses, `tools/course_order.py` is the single source of truth for modules, lessons, numbering, titles, slugs and navigation. Agents write only the lesson content. Edit `course_order.py` first when structure changes.
- **Agent-driven authoring.** The JSON courses are built in "etapas" (stages): one module per stage, one parallel agent per lesson. Do not merge several modules into one stage (this already burned a whole 5-hour usage window).
- **`ESTADO-DO-PROJETO.md` is the handoff file.** `typescript_studies`, `graphQL_studies`, `supabase_studies`, `python_studies`, `solution_architect_studies`, `docker_studies`, `mongodb_studies`, `sql_database_studies`, `cobol_estudies` and `bun_studies` each have one with the stage table, exact commands, content rules and past mistakes. **Read it fully before touching that course**, and update it at the end of each stage. "Next stage" means the first row marked **a seguir**. `typescript_studies/CLAUDE.md` holds its own course-level rules, which take precedence inside that folder.
- **Course order and audience.** The courses are cumulative. TypeScript assumes the JavaScript course was completed and must not re-teach JS. GraphQL and Supabase follow the supabase_studies structure (a `.md` lesson plus generated `.docx`/`.pptx`).
- **Module 14 of `graphQL_studies`** (`14-Servidor-de-Estudo/servidor/`) is a real Node project (Apollo Server 5, in-memory data, DataLoader). `npm test` runs its tests. `requests.http` is for the REST Client extension.
- Module 14 of `python_studies` (`14-Projetos-por-Area/projetos/`) holds four small runnable projects; two need `pip install -r requirements.txt` in a venv. Never put `.md` files under `projetos/` (the generator would pick them up).
- Module `.md` files must live at module-folder level only: the generator also picks up `.md` in any first-level folder, so delete scratch folders such as `_rascunho/` before generating (the root `.gitignore` ignores `_rascunho/`). Never put `.md` under `exemplos/` or `projetos/`.
- Generator limits (avoid them when writing lessons): no italics in headings or inside bold, no inline code inside bold, no `|` inside table cells. `docker_studies/tools/apoio/lint.py` checks this.
- When running agents to write lessons, use at most 3 at a time: waves of 20 died with Cloudflare 403 errors. A stray control character (for example a `` turned into a backspace) breaks generation with an XML error: search the `.md` for control characters.
- Docker safety when testing course examples: use only resources with an `est-` prefix, never run `prune`, never touch the user's `sqlserver` container or `supabase_*`/`db-mssql-snapshot_*` volumes, and remove everything created (use named volumes and `docker rm -v`). Host ports 1433 and 3306 belong to the user's own services.
- `cobol_estudies` (the folder name is the user's spelling): examples are GnuCOBOL 3.2.0 programs run in Docker. The `Dockerfile` in `00-Introducao/ambiente/` builds the image `est-cb-gnucobol:estudo` (remove it afterwards). COBOL fixed format loses text after column 72 silently and treats `D` in column 7 as a debug line, so keep code within columns 8 to 72. Data files in `exemplos/` are inputs, not build output.
- `bun_studies`: examples run with Bun 1.5.0 on Windows (written for 1.4.0, revised in December 2026; module 16 covers bun check/lint/fmt/compile and the 1.4 to 1.5 migration, exercises 46 to 49) and use no npm packages except `@types/bun` in module 16. Run Bun from an agent as `env -u CLAUDECODE -u AI_AGENT -u CLAUDE_CODE_ENTRYPOINT bun ...`, or Bun 1.5 switches to an XML-like output meant for agents; never leave `node_modules`, `bun.lock`, `.sqlite` or generated files in the course folder. When agents run servers, give each its own port range, and **never kill processes by name or filter** (the user has their own bun/node processes): only by the PID the agent launched.
- `english_studies` (English for pt-PT speakers, A1 to A2): lessons in Portuguese with English examples, British IPA, no code to execute; modules 00 to 14 complete. Exercises and solutions live only in modules 12 and 14 (assembled from per-module blocks; lessons just point to module 12). `Roteiro-12-Semanas/roteiro.html` is a generated, self-contained page: source data in `tools/roteiro/semanas.json`, template `tools/roteiro/template.html`, build with `python tools/roteiro/build_roteiro.py`. Do not edit the HTML by hand. Read its `ESTADO-DO-PROJETO.md` before extending.
- `hebrew_studies` (Hebrew for pt-PT speakers, zero to advanced, built in parts): same generator as english_studies plus `tools/rtl.py`, which sets complex-script font, `w:rtl` runs and right-to-left paragraphs for Hebrew text in the Word/PowerPoint output (a Portuguese sentence that starts with a Hebrew word stays left-to-right). Write Hebrew inside tables or mid-sentence, never in code blocks mixed with Latin text. Exercises live as `tools/exercicios/ex_NN.md` / `sol_NN.md` and `python tools/montar_exercicios.py` assembles modules 16 and 18 from them (rerun it, then regenerate those modules, after editing any block). Modules 00 to 22 are complete; 19 to 22 are complementary modules placed after the answer key so 16, 17 and 18 keep their numbers. `Roteiro-52-Semanas/roteiro.html` is generated from the lessons by `python tools/roteiro/build_roteiro.py` (plan in `tools/roteiro/plano.json`); regenerate it after changing a lesson. `tools/apoio/verificar_vocalizacao.py`, `verificar_tonica.py` and `verificar_pealim.py` check nikud, stress and verb forms against pealim.com (cached, throttled; keep the cache outside the project). To check Hebrew rendering, export to PDF via Office COM and read word positions with PyMuPDF; EMF page images mislead. Read its `ESTADO-DO-PROJETO.md` before extending.
- `stoicism_studies` (Stoicism for pt-PT readers, from the ancient sources to daily practice): same generator as english_studies, modules 00 to 15 complete (12 lessons, then exercises in 13, cheat sheet in 14, answer key in 15; exercises are written directly in 13 and 15 with matching global numbers). Lessons end with `## Fontes e leituras` (the generator filters that title). Quotations are the author's own translations, checked against public-domain English translations on Wikisource (Long, Gummere, Basore, Stewart) and the Latin on The Latin Library; Gutenberg is unreachable from this network (TLS blocked) and Python's SSL fails here, so download with `curl` and parse with Python. Cite by fixed divisions (Manual 5, Diatribes 1.1, Meditações 4.3, Cartas 13.4, DL 7.87). Read its `ESTADO-DO-PROJETO.md` before extending.
- `physics_studies` (physics for pt-PT learners, secondary school to early university): same generator as stoicism_studies, modules 00 to 16 complete (14 lessons, then exercises in 14, cheat sheet with constants and formulas in 15, answer key in 16). Exercises live as `tools/exercicios/ex_NN.md` / `sol_NN.md` and `python tools/montar_exercicios.py` assembles modules 14 and 16 (rerun it, then regenerate those modules). Writing rules for lessons are in `tools/BRIEFING-AULAS.md`: decimal comma, g = 9,8 m/s², Unicode sub/superscripts (they render in Calibri and Consolas; avoid combining characters and ∓, ⇒, ∝), no `|` in table cells, every number computed in Python first, CODATA 2022 constants. Link OpenStax chapter pages (`/books/.../pages/N-introduction`), never `/details/` pages (soft 404). Read its `ESTADO-DO-PROJETO.md` before extending.
- `rust_studies` (Rust for developers who know JavaScript, TypeScript or Python): modules 00 to 18 (00 setup, 01 to 14 lessons, 15 final project, then exercises in 16, cheat sheet in 17, answer key in 18). Written and executed with Rust 1.101.0, edition 2024, on Windows (MSVC toolchain). Each lesson module has `exemplos/`, a Cargo package named `mNN-exemplos` with one binary per example in `src/bin/NN-name.rs` (run `cargo run --bin NN-name` from that folder); module 15 is the `loja` CLI package in `15-Projeto-Final/loja/`. External crates only in modules 09 (serde, serde_json), 13 (tokio) and 15 (clap, serde, serde_json). When running examples, set `CARGO_TARGET_DIR` outside the repository and delete the `Cargo.lock` files afterwards (both are gitignored, but keep the course clean). Lesson writing rules, module boundaries and the list of recent features per version are in `tools/BRIEFING-AULAS.md`: outputs pasted from real runs, compiler errors from real compilations, no `|` in table cells (so no closures in tables), anything with `*` inside backticks. Exercises live as `tools/exercicios/ex_NN.md` / `sol_NN.md` and `python tools/montar_exercicios.py` assembles modules 16 and 18. Shared data (the loja dataset with prices in cents) is in `00-Introducao/dados/`. Read its `ESTADO-DO-PROJETO.md` before extending.
- `history_of_ancient_rome_studies` (history of Rome for pt-PT readers, from the founding to 1453, including the Eastern Empire): same generator as physics_studies, modules 00 to 19 (00 sources, dates and geography; 01 to 16 lessons, with 10 to 12 thematic and 15 and 16 on the Eastern Empire; then exercises in 17, cheat sheet in 18, answer key in 19). Each lesson has at least two `### Fonte em análise` boxes with the author's own translation of a short passage (15 to 70 words), checked against public-domain English translations (Wikisource, LacusCurtius, Fordham, Livius.org) and the Latin on The Latin Library; never copy modern copyrighted translations. Writing rules and module boundaries are in `tools/BRIEFING-AULAS.md`. LacusCurtius works only over http and its URLs need `%2A` for `*`; the generator cuts links at the first `)`, so write `(` and `)` in URLs as `%28` and `%29`; The Latin Library answers 200 with "Pagina amissa" for missing pages (soft 404). Exercises live as `tools/exercicios/ex_NN.md` / `sol_NN.md` and `python tools/montar_exercicios.py` assembles modules 17 and 19. Read its `ESTADO-DO-PROJETO.md` before extending.
- `typescript_studies` has a `package.json` (devDependency `typescript`) used to validate code samples. `node_modules` is ignored by the generators.
- `codex_studies/.qa/` has helpers to render the Office files for visual QA (`render_office_qa.ps1`).

## Content conventions (graphQL/supabase, representative of the others)

- Callouts are written `**DICA:**`, `**ATENÇÃO:**`, `**NOTA:**`, `**PRATICAR:**`.
- Code goes in blocks indented with 4 spaces, and comparisons go in Markdown tables.
- Each lesson ends with `## Fontes oficiais` (official links).
- Don't claim library behaviour without checking it. Run the code with `node` when possible.
- Exercises are numbered globally across modules and collected in the exercises module. Keep cross-references consistent with the answer-key module.

## Housekeeping

- Stop any dev server, watcher or background process you start, and confirm the ports are free before finishing. The user tests on their own afterwards.
- Delete `tools/__pycache__` after generating.
- If a `.docx` is open in Word, regeneration fails on that file (it is locked). Ask the user to close it and rerun with `--only`.
