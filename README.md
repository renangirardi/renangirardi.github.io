# 🚀 Renan Girardi | Personal Portfolio

A modern, highly modular personal portfolio website built with **Angular 22**. This application serves as an interactive resume and project showcase, designed with a focus on component-driven architecture, clean code principles, and a seamless, responsive user experience.

Check out the live version here: [renangirardi.github.io](https://renangirardi.github.io)

## ✨ Key Features

- **Dynamic Portfolio & CV:** Structured presentation of professional experience, education, and projects, managed through dedicated Angular services and strongly typed models.
- **Custom UI Components:** Fully custom-built, lightweight UI elements (Image Galleries, Sliders, Skill Bars, and Tags) crafted without relying on heavy external component libraries (like Material or Bootstrap).
- **"About Me" Page:** Personal story and interests, followed by a section on generative AI with a gallery of AI-made images.
- **GitHub Gist Integration:** Seamless integration to fetch the site's content (experience, education, certificates, projects and gallery images) from GitHub Gists.
- **Scroll Animations:** Smooth, native user experience using a custom attribute directive (`fade-in.directive`) to trigger animations as elements enter the viewport.
- **Deployment:** Published to GitHub Pages with `angular-cli-ghpages`, by a command run by hand. There is no CI yet.

## 🛠 Tech Stack

- **Framework:** Angular 22
- **Language:** TypeScript 6
- **Runtime:** Node.js `^22.22.3 || ^24.15.0 || >=26` (`.nvmrc` holds the version used)
- **Styling:** CSS3 (Native CSS with modern features)
- **Icons:** Simple Icons
- **Testing:** Karma & Jasmine
- **Linting/Formatting:** ESLint & Prettier
- **Deployment:** GitHub Pages

## 🏗 Architecture & Engineering Decisions

I'm a Senior Fullstack Engineer, and I architected this project focusing on maintainability, scalability, and performance:

- **Strict Folder Architecture:** The app is strictly divided into `core` (singletons, models, services, directives), `features` (smart components and routed pages), and `shared` (dumb/reusable UI components). This ensures clear boundaries and makes the codebase highly scalable.
- **Building over Importing:** Instead of installing third-party packages for UI elements, I engineered custom solutions for complex elements like the `image-slider` and `image-gallery`. This gave me 100% control over the DOM and styles.
- **Dynamic Icon Rendering:** Implemented a scalable icon system using the `simple-icons` library combined with a custom utility function (`simple-icons-slugs.ts`) to dynamically fetch and render SVG brand icons across the app.
- **Custom Directives for Performance:** Created a reusable `fade-in` directive using the Intersection Observer API to handle scroll animations natively, avoiding the overhead of heavy animation libraries.
- **Strong Typing:** Leveraged TypeScript to its fullest by defining strict interfaces and models (e.g., `experience.ts`, `certificate.ts`) for all data flowing through the `core` services.

## 🚀 How to Run Locally

> **Note:** a clean clone installs, but does not build or test yet. The `content-in-repository` entry in the [feature backlog](docs/feature-backlog.md) fixes this; until then, the steps below do not all work.

1. **Clone the repository:**
   git clone https://github.com/renangirardi/renangirardi.github.io.git
   cd renangirardi.github.io
2. **Install dependencies:**
   npm install

3. **Start the development server:**
   npm start

4. **Open in your browser:**
   Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## 🧪 Running Tests

To execute unit tests with Karma and Jasmine:
npm run test

To generate a code coverage report:
npm run test:coverage

## 📜 npm Scripts

- `npm start`: local development server (fails on a clean clone)
- `npm run build`: production build (fails on a clean clone)
- `npm test`, `npm run test:coverage`: unit tests, with coverage (fail on a clean clone)
- `npm run check-code`: ESLint
- `npm run typecheck`: TypeScript type check (fails on a clean clone)
- `npm run format:check`: Prettier check (fails today)
- `npm run audit:deps`: dependency audit
- `npm run deploy`: publishes the last build to GitHub Pages

## 📚 Documentation

- [Quest Brief](docs/quest-brief.md): goal and scope
- [Architecture](docs/architecture.md) and [decision records](docs/adr/)
- [Accessibility](docs/accessibility.md)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
