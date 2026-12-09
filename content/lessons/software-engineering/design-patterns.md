---
title: Design principles and patterns
word: design pattern
week: 6
topic: SOLID, coupling and cohesion, and common design patterns
tier: hard
minutes: 8
---
## Core idea

Code that works today must also be easy to change tomorrow. Good object-oriented design keeps each part focused and loosely connected to the others, so a change in one place doesn't ripple everywhere. **Design principles** say what to aim for; **design patterns** are proven, named solutions to problems that keep recurring.

## Coupling and cohesion

- **Cohesion**: how closely the responsibilities inside one module belong together. Aim **high**: a `PdfExporter` that only exports PDFs.
- **Coupling**: how much one module depends on the internals of another. Aim **low**: talk through small interfaces, not through other classes' fields.

A class that formats reports, sends email and writes to the database has low cohesion; a class that reaches into another's private data has high coupling.

## SOLID

- **S**ingle responsibility: a class should have one reason to change.
- **O**pen/closed: open for extension, closed for modification; add a new payment type by adding a class, not by editing a growing `if/else`.
- **L**iskov substitution: a subclass must work wherever its base class is expected. A `Square` that forces width = height breaks code that sets a `Rectangle`'s width and height independently.
- **I**nterface segregation: many small, specific interfaces beat one fat interface that forces classes to implement methods they don't need.
- **D**ependency inversion: high-level code depends on abstractions (interfaces), not on concrete low-level classes; pass dependencies in (**dependency injection**) so they can be swapped, e.g. for testing.

## Common patterns

From the "Gang of Four" catalogue (1994):

| Pattern | Problem it solves |
|---|---|
| **Singleton** | exactly one shared instance (e.g. a configuration object); use sparingly, it is global state |
| **Factory** | create objects without the caller naming the concrete class |
| **Observer** | notify many subscribers automatically when an object changes (event listeners, UI updates) |
| **Strategy** | swap interchangeable algorithms at run time (sorting, pricing, payment rules) |
| **Adapter** | make an existing class fit an interface it wasn't written for (wrapping a third-party API) |
| **Decorator** | add behaviour to an object by wrapping it, without subclassing (adding compression or logging to a stream) |

```java
interface PaymentStrategy { void pay(int amount); }
class CardPayment implements PaymentStrategy { public void pay(int a) { /* ... */ } }
class Checkout {
    private final PaymentStrategy strategy;          // depends on the abstraction
    Checkout(PaymentStrategy s) { strategy = s; }    // injected
    void complete(int total) { strategy.pay(total); }
}
```

Adding PayPal means a new `PaypalPayment` class: open/closed, strategy and dependency inversion in one example. Patterns are tools, not goals: applying them where they aren't needed adds complexity.

## Worked example

A `Rectangle` reference holds a `Square` whose setters keep both sides equal. Code calls `setWidth(5)` then `setHeight(4)` and expects area 20, but gets 16: Liskov substitution is broken. Fix: don't make `Square` a subclass of a mutable `Rectangle`.

## Recap

- High cohesion, low coupling.
- SOLID: single responsibility, open/closed, Liskov, interface segregation, dependency inversion.
- Singleton, Factory, Observer, Strategy, Adapter, Decorator.
- Use patterns where they solve a real problem.

## Check yourself

### What does high cohesion mean?
- [x] A module's responsibilities are closely related
- [ ] A module depends on many others
- [ ] A module is very large
Why: Focused modules are easier to understand and change.

### Which principle says "open for extension, closed for modification"?
- [ ] Single responsibility
- [x] Open/closed
- [ ] Liskov substitution
Why: New behaviour is added by new code, not by editing old code.

### Which pattern notifies subscribers when an object changes?
- [ ] Factory
- [x] Observer
- [ ] Adapter
Why: Event listeners are observers.

## Final test

### Which SOLID principle is violated: [[pick(t, "a User class that validates input, saves to the database and sends emails", "adding a new shape means editing a long if/else inside the area() method", "a Penguin subclass of Bird throws an error from fly()", "a Printer interface forces simple printers to implement fax() and scan()", "an OrderService creates a MySqlDatabase object directly inside its constructor", "an Invoice class that both calculates totals and renders PDF files", "every new discount type requires changing the Checkout class", "a ReportGenerator depends on the concrete EmailSender class instead of an interface")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 4, 0, 1, 4)
- [x] [[pick(L, "Single responsibility", "Open/closed", "Liskov substitution", "Interface segregation", "Dependency inversion")]]
- [ ] [[pick((L + 1) % 5, "Single responsibility", "Open/closed", "Liskov substitution", "Interface segregation", "Dependency inversion")]]
- [ ] [[pick((L + 2) % 5, "Single responsibility", "Open/closed", "Liskov substitution", "Interface segregation", "Dependency inversion")]]
- [ ] [[pick((L + 3) % 5, "Single responsibility", "Open/closed", "Liskov substitution", "Interface segregation", "Dependency inversion")]]
Why: S = one reason to change; O = extend without editing; L = subclasses must be substitutable; I = small interfaces; D = depend on abstractions.

### Which design pattern fits: [[pick(t, "the app must have exactly one shared configuration object", "code should create a Shape without naming Circle or Square directly", "several widgets must update automatically when the data changes", "the user can switch between different route-finding algorithms at run time", "a third-party weather API must fit our own WeatherSource interface", "add encryption to a file stream without changing the stream class", "UI components subscribe to a shopping cart's changes", "choose a tax-calculation rule per country without if/else chains")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 4, 5, 2, 3)
- [x] [[pick(L, "Singleton", "Factory", "Observer", "Strategy", "Adapter", "Decorator")]]
- [ ] [[pick((L + 1) % 6, "Singleton", "Factory", "Observer", "Strategy", "Adapter", "Decorator")]]
- [ ] [[pick((L + 2) % 6, "Singleton", "Factory", "Observer", "Strategy", "Adapter", "Decorator")]]
- [ ] [[pick((L + 4) % 6, "Singleton", "Factory", "Observer", "Strategy", "Adapter", "Decorator")]]
Why: Singleton = one instance; Factory = hide which class is created; Observer = notify subscribers; Strategy = swappable algorithms; Adapter = fit an interface; Decorator = wrap to add behaviour.

### Which describes this design: [[pick(t, "one class formats reports, sends email and writes log files", "class A reads and changes class B's private fields directly", "modules talk only through small, well-defined interfaces", "a PdfExporter class contains only PDF-export logic", "a Utils class collects unrelated helper functions for dates, strings and networking", "changing the database table layout forces edits in 30 UI classes", "the payment module can be swapped because others see only its interface", "a Matrix class has only matrix operations")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Low cohesion (bad)", "High coupling (bad)", "Low coupling (good)", "High cohesion (good)")]]
- [ ] [[pick((L + 1) % 4, "Low cohesion (bad)", "High coupling (bad)", "Low coupling (good)", "High cohesion (good)")]]
- [ ] [[pick((L + 2) % 4, "Low cohesion (bad)", "High coupling (bad)", "Low coupling (good)", "High cohesion (good)")]]
- [ ] [[pick((L + 3) % 4, "Low cohesion (bad)", "High coupling (bad)", "Low coupling (good)", "High cohesion (good)")]]
Why: Cohesion is about what's inside one module; coupling is about dependencies between modules.

### A `Rectangle` variable refers to a `Square` whose setters keep both sides equal. The code calls `setWidth([[w]])` then `setHeight([[h]])`. What is the area, and what does it show?
Given: w = 3..9; h = 2..8
Require: w != h
- [x] [[h^2]]; the Liskov substitution principle is broken
- [ ] [[w*h]]; no principle is broken
- [ ] [[w^2]]; the Liskov substitution principle is broken
- [ ] [[w*h]]; the open/closed principle is broken
Why: Setting the height also sets the width, so the area is $[[h]]^2 = [[h^2]]$ instead of the expected $[[w]] \times [[h]] = [[w*h]]$: the subclass can't stand in for its base class.

### A [[pick(t, "Checkout", "Notifier", "ReportService", "Importer")]] class must support a new [[pick(t, "payment method", "message channel", "export format", "file format")]]. With the [[pick(u, "strategy pattern and an interface", "existing long if/else chain")]], what has to change?
Given: t = 0..3; u = 0..1
- [x] [[pick(u, "Only a new class implementing the interface is added", "The existing class must be edited to add another branch")]]
- [ ] [[pick(1 - u, "Only a new class implementing the interface is added", "The existing class must be edited to add another branch")]]
- [ ] Every class in the system must be recompiled by hand
- [ ] Nothing; it works automatically
Why: With a strategy interface the code is open for extension and closed for modification; an if/else chain must be edited each time.

### What is dependency injection?
- [ ] Inserting malicious code
- [x] Passing a class's dependencies in from outside rather than creating them inside
- [ ] Adding a library to the project
- [ ] Calling a method recursively
Why: It makes dependencies swappable, e.g. with fakes in tests.

### Why use Singleton sparingly?
- [x] It is global state, which hides dependencies and makes testing harder
- [ ] It uses too much memory
- [ ] It can't be implemented in Java
- [ ] It creates many objects
Why: Any code can reach it, so changes anywhere can affect it.

### What is a design pattern?
- [ ] A finished library you import
- [x] A named, reusable solution to a common design problem
- [ ] A UI colour scheme
- [ ] A testing framework
Why: Patterns are ideas to adapt, not code to copy.

### What does the Adapter pattern do?
- [ ] Notifies subscribers
- [x] Converts one interface into another that clients expect
- [ ] Ensures one instance
- [ ] Chooses an algorithm at run time
Why: Like a travel plug adapter.

### Why is low coupling desirable?
- [ ] It makes code longer
- [x] Changes in one module are less likely to force changes in others
- [ ] It removes the need for interfaces
- [ ] It speeds up the CPU
Why: Modules can be developed, tested and replaced independently.

### What does interface segregation recommend?
- [x] Several small, specific interfaces rather than one large one
- [ ] One interface for the whole system
- [ ] No interfaces at all
- [ ] Interfaces with only static methods
Why: Classes shouldn't be forced to implement methods they don't use.

### How does Decorator differ from subclassing?
- [ ] It is the same
- [x] It adds behaviour by wrapping an object at run time, and wrappers can be combined
- [ ] It removes behaviour
- [ ] It only works with interfaces that have one method
Why: Combining features with subclasses would need a class for every combination.

### Who wrote the classic 1994 design patterns catalogue?
- [ ] Linus Torvalds
- [x] The "Gang of Four": Gamma, Helm, Johnson and Vlissides
- [ ] Alan Turing
- [ ] The Agile Manifesto authors
Why: *Design Patterns: Elements of Reusable Object-Oriented Software*.

### What does the single responsibility principle mean?
- [ ] A class has only one method
- [x] A class should have only one reason to change
- [ ] Only one developer may edit a class
- [ ] A program has one class
Why: Mixing concerns means unrelated changes collide in one class.

### When is applying a pattern a mistake?
- [ ] Never
- [x] When the problem it solves isn't present, so it only adds complexity
- [ ] When the code is in Java
- [ ] When there are tests
Why: Simplicity is also a design goal.
