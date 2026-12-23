*This project has been created as part of the 42 curriculum by irabelo.*

# Discovery Piscine

## Description

In this project, I solve a series of exercises in Shell, HTML, CSS and JavaScript to understand how the command line and web pages work.

The main concepts explored are **shell scripts**, **page structure**, **responsive design**, **DOM manipulation**, **events** and **cookies**.

The project contains 23 exercises: 22 individual exercises, from `cell00` to `cell03`, and the `rush`, a resume website made by a team of two.

## Table of Contents

- [Exercise Overview](#exercise-overview)
  - [Shell (`cell00`)](#shell-cell00)
  - [HTML (`cell01`)](#html-cell01)
  - [CSS (`cell02`)](#css-cell02)
  - [JavaScript (`cell03`)](#javascript-cell03)
  - [Resume Website (`rush`)](#resume-website-rush)
  - [Special Cases](#special-cases)
- [Contributions](#contributions)
- [Instructions](#instructions)
  - [Requirements](#requirements)
  - [Installation](#installation)
  - [Usage](#usage)
- [Resources](#resources)
  - [Documentation and References](#documentation-and-references)
  - [AI Usage](#ai-usage)

## Exercise Overview

Each directory from `cell00` to `cell03` covers one theme, and each exercise has its own directory inside it.

### Shell (`cell00`)

| Exercise | File | Description |
| --- | --- | --- |
| `ex00` | None | Creates the exercise directories with `mkdir` and `cd`. The subject asks for an empty directory, which Git does not store, so it is not in the repository. |
| `ex01` | `z` | File whose content is `Z` followed by a newline, so `cat z` prints `Z`. |
| `ex02` | `midLS` | Command that lists the files and directories in the current directory, except the hidden ones, separated by commas. |
| `ex03` | `count_files.sh` | Script that prints the number of files and directories in the current directory, except the hidden ones. |
| `ex04` | `argv.sh` | Script that prints its first three arguments, one per line. |
| `ex05` | `build.sh` | Script that creates one directory for each argument, with `ex` added to the beginning of its name. |

### HTML (`cell01`)

The styles of these pages are inside the HTML files, in a `<style>` tag.

| Exercise | File | Description |
| --- | --- | --- |
| `ex00` | `helloworld.html` | Page that displays `Hello World`. |
| `ex01` | `piscineweb.html` | Page with a large, centered title. |
| `ex02` | `piscineweb.html` | The page from `ex01`, with two images below the title. |
| `ex03` | `piscineweb.html` | The page from `ex02`, with a link to a video on the first image. |
| `ex04` | `basics.html` | Page about online shops, with a pink background, two images side by side, a link under each one, a horizontal line and a copyright notice. |
| `ex05` | `tab.html` | Table with two cells, each with its own text and color. |
| `ex06` | `responsive.html` | The table from `ex05`, which covers the whole page and adapts to the size of the window. |

### CSS (`cell02`)

From this directory on, the styles are in a separate CSS file.

| Exercise | Files | Description |
| --- | --- | --- |
| `ex00` | `responsive.html`, `responsive.css` | The responsive table from `cell01`, split into HTML and CSS. |
| `ex01` | `menu.html`, `menu.css` | Drop-down menu without JavaScript, made with the `<details>` and `<summary>` tags. |
| `ex02` | `parallax.html`, `parallax.css` | Page with a **parallax** effect: the two background images stay fixed while the content scrolls over them. |
| `ex03` | `card.html`, `card.css` | User profile card with a picture, a login, a description, social network links and a `Contact` button, aligned with an invisible table. |

### JavaScript (`cell03`)

The exercises from `ex00` to `ex03` use only JavaScript, without libraries.

| Exercise | Files | Description |
| --- | --- | --- |
| `ex00` | `background.html`, `background.css`, `background.js` | Button that changes the background of the page to a random color. |
| `ex01` | `balloon.html`, `balloon.css`, `balloon.js` | Balloon that grows by 10px on each click and shrinks by 5px when the mouse leaves it, changing color each time. |
| `ex02` | `calc.html`, `calc.css`, `calc.js` | Calculator with the operators `+`, `-`, `*`, `/` and `%`. It shows the result in an alert and in the browser console. |
| `ex03` | `index.html`, `todo.css`, `todo.js` | To-do list where items are added with the `New` button and removed with a click, after a confirmation. The list is saved in a **cookie**. |
| `ex04` | `ex00bis`, `ex01bis`, `ex02bis`, `ex03bis` | The four previous exercises, rewritten with the jQuery library. |

### Resume Website (`rush`)

The website is in `rush/ex00` and uses the Bootstrap framework. The `rush/author` file contains the logins of the team.

| File | Description |
| --- | --- |
| `index.html` | Home page with a link to each resume. |
| `ircjunio.html`, `ldrcerqu.html` | Resume pages, with a navigation bar that stays fixed while the page scrolls. The sections are `About`, `Experience`, `Projects` and `Contact`. |
| `style.css` | Styles that complete the ones from Bootstrap. |
| `ircjunio-profile.jpg`, `ldrcerqu-profile.jpg` | Photos used in the resume pages. |

### Special Cases

- `argv.sh` and `build.sh` — print `No arguments supplied` when they receive no arguments.
- **Balloon** — starts at 200px and never gets smaller than that. When it grows beyond 420px, it explodes and returns to 200px.
- **Calculator** — shows `Error :(` when a field is not a non-negative integer, and `It's over 9000!` in a division or modulo by zero. Every 30 seconds, it shows the reminder `Please, use me...`.
- **To-do list** — ignores empty items. The cookie expires 24 hours after the last change to the list.

## Contributions

The exercises from `cell00` to `cell03` are individual and were made by `irabelo`.

The `rush` was made by `irabelo`, whose login is `ircjunio` in the project files, and `ldrcerqu`. We made the home page, the styles and the two resume pages together.

## Instructions

### Requirements

The following tools are required to run the project:

- `bash` — runs the shell scripts.
- A web browser — displays the pages.
- An internet connection — loads the external images, jQuery and Bootstrap.
- `python3` — starts a local web server (see [Usage](#usage)).

### Installation

No installation is required.

### Usage

#### Shell Scripts

From the `cell00/ex04` directory, run:

```sh
./argv.sh Hello World 42
```

**Output:**
```
Hello
World
42
```

From the `cell00/ex05` directory, run:

```sh
./build.sh 01 02
ls
```

**Output:**
```
build.sh
ex01
ex02
```

`midLS` is not executable, so it is run with `bash`. From the root directory of the repository, run:

```sh
bash cell00/ex02/midLS
```

**Output:**
```
README.md, cell00, cell01, cell02, cell03, rush
```

#### Web Pages

From the root directory of the repository, start a local web server:

```sh
python3 -m http.server 8000
```

Then open the page of an exercise in the browser. For example:

- `http://localhost:8000/cell02/ex03/card.html` — the user profile card.
- `http://localhost:8000/cell03/ex03/` — the to-do list.
- `http://localhost:8000/rush/ex00/` — the resume website.

**Note:** The pages can also be opened directly from the file manager, but some browsers, such as Chrome, do not save cookies in this case, so the to-do list is lost when the page is closed.

## Resources

### Documentation and References

#### Official Documentation

- **42 Documentation** — the project subjects were used to check the requirements and the files to submit.

#### Articles and Online References

- [W3Schools](https://www.w3schools.com/) — used to study HTML, CSS and JavaScript.

### AI Usage

No AI tools were used to write the project's code. AI was used to learn the concepts behind the project and to help write this README.
