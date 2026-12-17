# WebDevelopment

HTML, CSS, Tailwind CSS, JavaScript aur Git/GitHub seekhne ke liye banaya gaya hands-on frontend learning repository. Isme topic-wise examples, practice files, interactive pages aur static/multi-page projects included hain.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=323330)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

## Repository Structure

```text
WebDevelopment/
├── Frontend/
│   ├── HTML/          HTML fundamentals, tags, tasks aur projects
│   ├── CSS/           CSS concepts, layouts aur e-commerce project
│   ├── JavaScript/    Daily JS lessons, DOM, APIs aur projects
│   ├── Tailwind_CSS/  Tailwind CDN aur CLI setup
│   └── Git/           Git aur GitHub learning pages
├── .gitignore
└── README.md
```

## Learning Topics

### HTML

HTML folder document structure, elements, tags, forms, tables, media aur semantic markup ko step-by-step cover karta hai.

- Basic HTML structure aur elements
- Headings, paragraphs, lists, links aur text formatting
- Forms, inputs, validation aur tables
- Images, audio, video, iframes aur media elements
- Div, inline/block elements aur entities
- Semantic HTML
- HTML exercises aur multi-page e-commerce project

**Important folders and entry points**

| Topic | Location |
| --- | --- |
| Complete HTML course | [Frontend/HTML/compleateHtmlCourse](./Frontend/HTML/compleateHtmlCourse/) |
| Basic HTML | [Frontend/HTML/TOPIC/Basic](./Frontend/HTML/TOPIC/Basic/) |
| HTML tags | [Frontend/HTML/TOPIC/TAG](./Frontend/HTML/TOPIC/TAG/) |
| HTML tasks | [Frontend/HTML/TASK](./Frontend/HTML/TASK/) |
| HTML e-commerce project | [Frontend/HTML/PROJECT/E-Com.html](./Frontend/HTML/PROJECT/E-Com.html) |

### CSS

CSS folder visual styling aur responsive layout design ke practical examples rakhta hai.

- CSS integration types aur selectors
- Combinators, units, fonts aur colors
- Background, box model aur display properties
- Position, Flexbox aur Grid
- Responsiveness aur media queries
- Transition, transform aur animation
- Shared styling ke saath multi-page e-commerce project

**Important folders and entry points**

| Topic | Location |
| --- | --- |
| CSS types | [Frontend/CSS/TypesOfCss](./Frontend/CSS/TypesOfCss/) |
| Box model | [Frontend/CSS/BoxModel](./Frontend/CSS/BoxModel/) |
| Flexbox | [Frontend/CSS/Flex](./Frontend/CSS/Flex/) |
| Grid | [Frontend/CSS/Grid](./Frontend/CSS/Grid/) |
| Responsiveness | [Frontend/CSS/Responsiveness](./Frontend/CSS/Responsiveness/) |
| Transition, transform aur animation | [Frontend/CSS/Transition&Transform&Animation](./Frontend/CSS/Transition&Transform&Animation/) |
| CSS e-commerce project | [Frontend/CSS/PROJECT/E-Com.html](./Frontend/CSS/PROJECT/E-Com.html) |

### JavaScript

JavaScript section fundamentals se advanced browser concepts tak organized learning path provide karta hai.

**Day-wise fundamentals**

| Day | Topics |
| --- | --- |
| Day 1 | Variables, data types |
| Day 2 | Operators, conditions |
| Day 3 | Functions, loops |
| Day 4 | Arrays, numbers, Math, Date |
| Day 5 | Objects |
| Day 6 | Destructuring, map, filter, reduce |
| Day 7 | Scope, hoisting |
| Day 8 | Execution context |
| Day 9 | Type coercion, `this` |
| Day 10 | DOM, DOM events, bubbling, capturing, delegation |
| Day 11 | Form handling and validation |
| Day 12 | Practice and additional JavaScript work |

**Advanced concepts**

Folder [Frontend/JavaScript/advanceConcept](./Frontend/JavaScript/advanceConcept/) mein ye topics hain:

- Callback functions aur callback hell
- Promise aur Promise solving patterns
- `async`/`await`
- Browser Object Model
- Browser storage: local storage aur session storage
- Classes
- Inheritance
- `call`, `apply` aur `bind`
- Prototype-based behavior
- API-based projects

**JavaScript practice aur projects**

| Project | Location | Description |
| --- | --- | --- |
| JavaScript fundamentals page | [Frontend/JavaScript/Project](./Frontend/JavaScript/Project/) | Hinglish notes aur practice examples |
| Step-by-step ToDo | [Frontend/JavaScript/ProjectJs/Step_By_Step_Todo](./Frontend/JavaScript/ProjectJs/Step_By_Step_Todo/) | Task management application ka simple approach |
| Tailwind ToDo | [Frontend/JavaScript/ProjectJs/ToDo](./Frontend/JavaScript/ProjectJs/ToDo/) | Tailwind CSS aur JavaScript wala ToDo project |
| Mini e-commerce store | [Frontend/JavaScript/(Template) JS Project 3 - Mini E Commerce Store](./Frontend/JavaScript/(Template)%20JS%20Project%203%20-%20Mini%20E%20Commerce%20Store/) | DummyJSON API se products aur categories load karne wala store |
| Advanced project | [Frontend/JavaScript/advanceConcept/advanceProject](./Frontend/JavaScript/advanceConcept/advanceProject/) | Movie-related API project aur details pages |

### Tailwind CSS

Tailwind section CDN-based setup aur Tailwind CLI workflow dono demonstrate karta hai.

| Setup | Location |
| --- | --- |
| Tailwind CDN | [Frontend/Tailwind_CSS/Day1/CDN](./Frontend/Tailwind_CSS/Day1/CDN/) |
| Tailwind CLI | [Frontend/Tailwind_CSS/Day1/CLI](./Frontend/Tailwind_CSS/Day1/CLI/) |
| Tailwind Day 2 project | [Frontend/Tailwind_CSS/Day2/Project](./Frontend/Tailwind_CSS/Day2/Project/) |

CLI aur JavaScript projects Tailwind CSS 4 ke saath package setup use karte hain. Har package mein `build` aur `watch` scripts available hain.

### Git aur GitHub

[Frontend/Git](./Frontend/Git/) mein Git aur GitHub ka interactive learning guide available hai.

- Git installation aur terminal basics
- Repository creation
- `git status`, `git add`, `git commit`
- Commit history aur branches
- GitHub repository workflow
- Git Graph aur visual Git usage

## Getting Started

### Prerequisites

- Modern web browser
- VS Code ya koi bhi code editor
- Git
- Node.js aur npm for Tailwind CLI projects

### HTML, CSS aur JavaScript files run karna

Kisi bhi static `.html` file ko browser mein directly open kiya ja sakta hai. Better development experience ke liye VS Code mein Live Server extension use karein.

```text
Frontend/HTML/PROJECT/E-Com.html
Frontend/CSS/PROJECT/E-Com.html
Frontend/JavaScript/Project/javascript_fundamentals_sidebar_hinglish.html
Frontend/JavaScript/(Template) JS Project 3 - Mini E Commerce Store/index.html
Frontend/Git/index.html
```

### Tailwind CLI project run karna

Example ke liye Tailwind Day 1 CLI folder mein:

```powershell
cd Frontend\Tailwind_CSS\Day1\CLI
npm install
npm run build
```

CSS file ko automatically rebuild karne ke liye:

```powershell
npm run watch
```

Tailwind JavaScript projects bhi same workflow use karte hain:

```powershell
cd Frontend\JavaScript\ProjectJs\ToDo
npm install
npm run build
```

Tailwind CLI projects ka typical flow:

1. `input.css` mein Tailwind directives aur custom CSS add karein.
2. HTML classes ke according Tailwind classes likhein.
3. `npm run build` se `output.css` generate karein.
4. Development ke time `npm run watch` chala kar changes ko automatically compile karein.

## Projects Overview

### HTML E-Commerce Project

[HTML e-commerce project](./Frontend/HTML/PROJECT/E-Com.html) home, products, product details, contact, privacy policy aur terms pages se bana hai.

### CSS E-Commerce Project

[CSS e-commerce project](./Frontend/CSS/PROJECT/E-Com.html) layout aur styling concept ko shared CSS aur local images ke saath demonstrate karta hai.

### Mini JavaScript E-Commerce Store

Mini store [DummyJSON Products API](https://dummyjson.com/products) se:

- saare products fetch karta hai
- categories aur category filters render karta hai
- selected category ke products load karta hai
- product cards aur details pages generate karta hai

### ToDo Projects

Repository mein two ToDo implementations hain:

- Step-by-step version DOM aur JavaScript fundamentals practice ke liye
- Tailwind CLI version Tailwind CSS build setup aur modern styling ke liye

## Assets aur Ignore Rules

Repository mein HTML, CSS aur JavaScript examples ke liye local images, icon assets, audio aur generated placeholders included hain.

Root [`.gitignore`](./.gitignore) mein ye rules hain:

- Frontend ke HTML video files ignore hoti hain
- `node_modules/` directories ignore hoti hain
- Generated Tailwind `output.css` files ignore hoti hain

## Suggested Learning Order

1. HTML fundamentals aur tags
2. CSS basics, box model aur positioning
3. Flexbox aur Grid
4. Responsive design
5. JavaScript Day 1 se Day 12 tak
6. DOM aur form handling
7. Async JavaScript, APIs aur browser storage
8. Tailwind CSS CDN aur CLI
9. Git aur GitHub workflow
10. JavaScript projects aur e-commerce example

## Contributing

1. Repository fork karein.
2. Focused feature ya topic ke liye new branch banayein.
3. Relevant HTML, CSS ya JavaScript file update karein.
4. Browser mein related page/test run karke changes verify karein.
5. Clear summary ke saath pull request open karein.

## License

Repository ke liye abhi license specify nahi hai. License add hone tak content ke rights repository owner ke paas rahenge.

---

Created by [Md Sakir](https://github.com/sakirmd13).
