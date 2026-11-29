# Travlr

Full-Stack Web Application for a Travel Company

_NOTE: Developed as part of SNHU CS-465._

## Screenshots

### Client

![Client Facing Home Page](docs/assets/ClientHome.png)

### Admin

![Admin Facing Home Page](docs/assets/AdminHome.png)
![Admin Add Trip Page](docs/assets/AdminAddTrip.png)
![Admin Edit Trip Page](docs/assets/AdminEditTrip.png)
![Admin Login Page](docs/assets/AdminLogin.png)
![Admin Register Page](docs/assets/AdminRegister.png)

## Architecture

The application is divided into two distinct frontends: a customer-facing website (`app_server`) and an administrative Single-Page Application (`app_admin`). The customer-facing Express application uses Handlebars for Server-Side Rendering (SSR), organized into routes, views, and controllers. It leverages layouts and partials to reuse UI elements (such as headers and footers) across pages, with routes and controllers divided by endpoint. Conversely, the administrative Angular SPA uses a `src/app` directory where features are encapsulated into component-specific folders (e.g., `add-trip`). Each component bundles its own HTML, CSS, TypeScript files, with client-side navigation managed through `app.routes.ts`. Compared to traditional Express HTML and vanilla JavaScript, this component-driven SPA architecture enforces a cleaner separation of concerns and eliminates full-page reloads.

For the database tier, MongoDB's NoSQL document-based storage model supports flexible, JSON-like data structures, making it well-suited for variable content such as news articles and trip descriptions without requiring rigid relational migrations. Finally, the administrative SPA is secured using Express middleware and JSON Web Tokens (JWT) to ensure only authenticated users can perform Create, Read, Update, and Delete (CRUD) operations. By intercepting and validating administrative requests on the server, the application minimizes the risk of unauthorized client-side manipulation.

## Functionality

JSON (JavaScript Object Notation) is a lightweight, language-agnostic data interchange format used to transmit structured data across platforms. JavaScript, by contrast, is a programming language traditionally used in web browsers to add interactivity, and, through runtimes like Node.js (powered by Chrome's V8 engine) and frameworks like Express, to build backend services as well. JSON ties the frontend and backend together seamlessly because its syntax mirrors JavaScript object literals, allowing data to be serialized (`JSON.stringify`) and deserialized (`JSON.parse`) effortlessly between the Express API, MongoDB, and Angular TypeScript models.

During development, I refactored authentication logic by separating login and registration into dedicated, modular Angular components. Because these components are self-contained and decoupled from the underlying backend implementation, they can be reused across other applications with minimal adjustments, much like modern component libraries (e.g., shadcn/ui). Reusable UI components significantly reduce development time, maintain visual consistency, and allow backend services to be swapped or updated without rewriting the entire presentation layer.

## Testing

Due to the scope of the project, automated testing was not required; however, thorough manual and API testing remained a priority across the Express backend, REST API, and Angular SPA. API endpoints were verified using Postman to confirm that `GET`, `POST`, and `PUT` requests interacted properly with MongoDB, while frontend views were tested incrementally in the browser. Decoupling the API routes from the SPA made debugging much more manageable. One notable issue I resolved during testing was updating outdated Angular template loop syntax from the project guide to Angular's modern `@for` control flow syntax.

HTTP methods enable clean, predictable CRUD operations across the stack. For example, mutating methods (`POST`, `PUT`, `DELETE`) can be routed through authentication middleware before touching the database, which is far cleaner and less error-prone than relying on separate action-named routes like `/post_edit` or `/post_get`. Endpoints provide clear separation of concerns by resource (such as `/api/trips` and `/api/login`) and can be nested for granular control. Adding security layers, specifically JWT authentication, also introduces testing complexity, as protected endpoints can no longer be hit directly without first authenticating to obtain a valid token and attaching it as a Bearer header in Postman. From a security standpoint, only necessary data should be exposed on public endpoints, sensitive operations must remain behind authentication and authorization checks, internal server errors or stack traces should never be leaked back to the client, and dependencies should be kept up to date to minimize the attack surface.

## How to Run

1. Download or clone the repository.
2. Ensure that you have Node.js and the Angular CLI installed.
3. Download and install MongoDB, then update the environment keys in the sample env file.
4. Rename `env_sample` to `.env`.
5. From the project root folder, run `npm install`.
6. Run `npm start` to launch the Express server at `http://localhost:3000`.
7. Open a second terminal in the `app_admin` directory.
8. Run `npm install`.
9. Run `ng serve`.
10. Access the admin application at `http://localhost:4200`.

## Reflection

This course gave me hands-on experience with new frameworks like Angular and Handlebars while deepening my understanding of end-to-end full-stack architecture. Although my primary career focus has limited direct overlap with traditional web development, the core engineering principles reinforced here, client-server architecture, decoupled frontend/backend design patterns, RESTful API design, and defensive security practices, are directly transferable and make me a stronger, more marketable software engineer.
