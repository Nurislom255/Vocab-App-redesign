---
title: Software architecture
word: architecture
week: 5
topic: Layered, client–server, MVC and microservice architectures, and REST APIs
tier: full
minutes: 6
---
## Core idea

**Software architecture** is the high-level structure of a system: its major parts, their responsibilities, and how they communicate. It is decided early, is expensive to change later, and largely determines quality attributes such as performance, scalability, security and how easily teams can work in parallel. Most systems combine a few well-known **architectural styles**.

## Common styles

- **Layered**: the system is stacked in layers, each using only the one below, typically **presentation → business logic → data access → database**. Easy to understand and test; changes to one layer stay local.
- **Client–server**: clients (browsers, apps) send requests over a network to servers that hold shared data and logic. Almost every web and mobile app works this way.
- **Model–View–Controller (MVC)**: inside an application, the **model** holds data and business rules, the **view** displays it, and the **controller** handles input, updates the model and picks a view. Separating them lets the UI change without touching the logic.
- **Microservices**: the system is split into small, independently deployable services, each owning its own data and talking over the network (e.g. users, orders, payments). Teams can deploy and scale services separately, at the cost of network calls, distributed failures and harder debugging. A single deployable application is called a **monolith**; many products sensibly start as one.

When services call each other in a chain, failures multiply: if each of $n$ services is up with probability $a$, the whole chain is up with probability $a^n$.

## REST APIs

Services and front ends usually communicate through **REST** APIs over HTTP. Resources are named by URLs; HTTP methods say what to do:

| Action | Method and URL |
|---|---|
| list or read | `GET /students`, `GET /students/42` |
| create | `POST /students` |
| replace / update | `PUT /students/42` (or `PATCH` for a partial update) |
| delete | `DELETE /students/42` |

Responses carry **status codes**: `200 OK`, `201 Created`, `400 Bad Request` (invalid input), `401 Unauthorized` (not logged in), `403 Forbidden` (logged in but not allowed), `404 Not Found`, `500 Internal Server Error`. Data is usually JSON. REST is **stateless**: each request carries everything the server needs, which makes scaling easier.

## Worked example

A course-registration app: a React front end (client) calls a REST API; the API server is layered (controllers → services → repositories → PostgreSQL). As it grows, payments move into a separate microservice. `POST /enrolments` with `{"student": 42, "course": "CS201"}` returns `201 Created`; a request for an unknown course returns `404`.

## Recap

- Architecture = major parts, responsibilities, communication; hard to change later.
- Layered, client–server, MVC, microservices (vs monolith).
- REST: resources as URLs; GET, POST, PUT/PATCH, DELETE; status codes; stateless.
- Chains of services: availability $a^n$.

## Check yourself

### In MVC, which part handles user input?
- [ ] Model
- [ ] View
- [x] Controller
Why: It updates the model and chooses the view.

### What is a main benefit of microservices?
- [x] Services can be deployed and scaled independently
- [ ] There is no network communication
- [ ] Debugging becomes easier
Why: The trade-off is distributed complexity.

### Which HTTP method creates a new resource?
- [ ] GET
- [x] POST
- [ ] DELETE
Why: The server usually replies 201 Created.

## Final test

### Which architectural style is described: [[pick(t, "presentation, business logic and data access stacked so each uses only the one below", "browsers send requests to a central server that stores the shared data", "data and rules, display, and input handling are three separate parts of the app", "small services for users, orders and payments, each with its own database, deployed separately", "a banking app whose UI layer calls a service layer that calls a repository layer", "an email app on many phones talking to one mail server", "a web framework where routes call controllers that update models and render templates", "a streaming platform split into hundreds of independently deployed services")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Layered", "Client–server", "Model–View–Controller", "Microservices")]]
- [ ] [[pick((L + 1) % 4, "Layered", "Client–server", "Model–View–Controller", "Microservices")]]
- [ ] [[pick((L + 2) % 4, "Layered", "Client–server", "Model–View–Controller", "Microservices")]]
- [ ] [[pick((L + 3) % 4, "Layered", "Client–server", "Model–View–Controller", "Microservices")]]
Why: Layers stack; clients call servers; MVC splits model, view and controller; microservices are independent deployable services.

### Which REST request [[pick(t, "fetches", "creates", "updates", "deletes")]] [[pick(t, "the", "a new", "the", "the")]] [[pick(r, "student", "course", "order")]][[pick(t, " with id 42", "", " with id 42", " with id 42")]]?
Given: t = 0..3; r = 0..2
- [x] `[[pick(t, "GET", "POST", "PUT", "DELETE") + " /" + pick(r, "students", "courses", "orders") + pick(t, "/42", "", "/42", "/42")]]`
- [ ] `[[pick((t + 1) % 4, "GET", "POST", "PUT", "DELETE") + " /" + pick(r, "students", "courses", "orders") + pick((t + 1) % 4, "/42", "", "/42", "/42")]]`
- [ ] `[[pick((t + 2) % 4, "GET", "POST", "PUT", "DELETE") + " /" + pick(r, "students", "courses", "orders") + pick((t + 2) % 4, "/42", "", "/42", "/42")]]`
- [ ] `[[pick((t + 3) % 4, "GET", "POST", "PUT", "DELETE") + " /" + pick(r, "students", "courses", "orders") + pick((t + 3) % 4, "/42", "", "/42", "/42")]]`
Why: GET reads, POST creates (on the collection), PUT updates and DELETE removes a specific resource.

### Which status code should an API return when [[pick(t, "a student record is returned successfully", "a new order has just been created", "the request body is missing a required field", "the request has no login token", "the requested course id doesn't exist", "an unexpected exception crashes the handler")]]?
Given: t = 0..5
- [x] [[pick(t, "200 OK", "201 Created", "400 Bad Request", "401 Unauthorized", "404 Not Found", "500 Internal Server Error")]]
- [ ] [[pick((t + 1) % 6, "200 OK", "201 Created", "400 Bad Request", "401 Unauthorized", "404 Not Found", "500 Internal Server Error")]]
- [ ] [[pick((t + 2) % 6, "200 OK", "201 Created", "400 Bad Request", "401 Unauthorized", "404 Not Found", "500 Internal Server Error")]]
- [ ] [[pick((t + 4) % 6, "200 OK", "201 Created", "400 Bad Request", "401 Unauthorized", "404 Not Found", "500 Internal Server Error")]]
Why: 2xx = success, 4xx = the client's mistake, 5xx = the server's fault.

### A request passes through [[n]] services in a chain, each available [[a]] % of the time independently. About what is the availability of the whole chain?
Given: n = 2..10; a = one of 99, 99.5, 99.9
- [x] [[round(100*(a/100)^n, 3)]] %
- [ ] [[a]] %
- [ ] [[round(100 - n*(100 - a)/2, 3)]] %
- [ ] [[round(100*(a/100)^(2*n), 3)]] %
Why: All [[n]] must be up: $([[a/100]])^{[[n]]} \approx [[round((a/100)^n, 5)]]$. Long chains of calls lower availability.

### In an MVC web app, which part should [[pick(t, "check that an account balance never goes below zero", "turn a list of products into an HTML page", "read the submitted form and decide which page to show next", "store and validate the data of an order", "display a chart of monthly sales", "handle a click on the Delete button")]]?
Given: t = 0..5; L = pick(t, 0, 1, 2, 0, 1, 2)
- [x] [[pick(L, "The model", "The view", "The controller", "The database driver")]]
- [ ] [[pick((L + 1) % 4, "The model", "The view", "The controller", "The database driver")]]
- [ ] [[pick((L + 2) % 4, "The model", "The view", "The controller", "The database driver")]]
- [ ] [[pick((L + 3) % 4, "The model", "The view", "The controller", "The database driver")]]
Why: Business data and rules live in the model, presentation in the view, input handling in the controller.

### Why is architecture hard to change later?
- [ ] It is written in a special language
- [x] Everything else is built on top of its structure and decisions
- [ ] It is stored in the database
- [ ] Changing it is illegal
Why: Changing the foundations means changing much of the code.

### What is a monolith?
- [ ] A microservice
- [x] An application built and deployed as a single unit
- [ ] A database
- [ ] A type of server hardware
Why: Many products start as a monolith and split later.

### What does "stateless" mean for a REST API?
- [x] Each request carries all the information needed; the server keeps no session between requests
- [ ] The API has no data
- [ ] Responses never change
- [ ] It only supports GET
Why: Any server can handle any request, which makes scaling easy.

### What is a cost of microservices?
- [ ] They can't be scaled
- [x] Network calls, distributed failures and harder debugging and testing
- [ ] Teams must share one codebase
- [ ] They can't use databases
Why: In-process calls become network calls that can fail.

### What is the main rule of a strict layered architecture?
- [ ] Every layer calls every other layer
- [x] Each layer uses only the layer directly below it
- [ ] There are exactly two layers
- [ ] The database calls the UI
Why: Dependencies point one way, so changes stay local.

### What is the difference between 401 and 403?
- [x] 401: not authenticated; 403: authenticated but not allowed
- [ ] They are the same
- [ ] 401 is a server error
- [ ] 403 means not found
Why: Logging in fixes 401 but not 403.

### What format do REST APIs most often use for data?
- [ ] Binary images
- [x] JSON
- [ ] Excel files
- [ ] Plain C structs
Why: It's simple, text-based and supported everywhere.

### Which quality attributes does architecture strongly influence?
- [ ] Only the colour scheme
- [x] Performance, scalability, security and maintainability
- [ ] Only the programming language
- [ ] None
Why: They depend on how the parts are arranged and communicate.

### What does PATCH do compared with PUT?
- [ ] Deletes a resource
- [x] Updates only some fields instead of replacing the whole resource
- [ ] Creates a collection
- [ ] Reads a resource
Why: PUT replaces; PATCH modifies partially.

### In client–server, where is shared data usually kept?
- [ ] On every client separately
- [x] On the server
- [ ] In the browser's cache only
- [ ] Nowhere
Why: Clients request it over the network.
