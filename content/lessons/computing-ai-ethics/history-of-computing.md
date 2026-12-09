---
title: History and scope of computing
word: computing
week: 1
topic: History and scope of computing
tier: full
minutes: 5
---
## Core idea

Computers went from rooms full of valves to chips with billions of transistors in a single lifetime. Knowing the main steps explains why today's machines look the way they do, and the field of **computing** now spans several disciplines and many careers.

## From calculators to the cloud

| Year | Milestone |
|---|---|
| 1642 | Pascal's mechanical adding machine |
| 1837 | Babbage designs the **Analytical Engine**; Ada Lovelace writes the first published algorithm for it |
| 1936 | Alan **Turing** describes a universal machine that can run any algorithm |
| 1945 | **ENIAC**, an early electronic general-purpose computer (about 18,000 vacuum tubes) |
| 1947 | The **transistor** is invented |
| 1952 | Grace Hopper builds one of the first compilers |
| 1958 | The **integrated circuit** puts many transistors on one chip |
| 1971 | The first microprocessor, the Intel 4004 |
| 1981 | The IBM PC makes personal computers common |
| 1991 | Tim Berners-Lee's **World Wide Web** goes public |
| 2007 | The modern smartphone |
| 2010s | **Cloud** computing and deep learning take off |
| 2022 | Large language models reach the public |

## Moore's law

In 1965 Gordon Moore observed that the number of transistors on a chip doubles about every **two years**. After $y$ years a chip has about $2^{y/2}$ times as many. That steady doubling, for over 50 years, made computers millions of times faster and cheaper. It is slowing now, as transistors approach the size of a few atoms.

## Computing as a discipline

| Field | Focus |
|---|---|
| Computer science | algorithms, theory, programming languages, AI |
| Computer engineering | hardware, chips, embedded systems |
| Software engineering | building large, reliable software in teams |
| Information systems | using technology to run organisations |
| Information technology | running networks, servers and users' systems |

Careers range from software developer and data scientist to security analyst, network engineer and AI researcher, and nearly every engineering job now involves computing.

## Worked example

A chip had 2 billion transistors. With Moore's law, 6 years later a chip has about $2 \times 2^{6/2} = 2 \times 8 = 16$ billion.

## Recap

- Mechanical → electronic (valves) → transistors → integrated circuits → microprocessors → PC → web → mobile → cloud and AI.
- Moore's law: transistor count doubles about every 2 years.
- Computing covers CS, CE, SE, IS and IT.

## Check yourself

### Who wrote the first published algorithm for a machine?
- [x] Ada Lovelace
- [ ] Alan Turing
- [ ] Tim Berners-Lee
Why: Her notes on Babbage's Analytical Engine.

### What did the transistor replace?
- [ ] Integrated circuits
- [x] Vacuum tubes (valves)
- [ ] Punched cards
Why: Transistors are smaller, cooler and far more reliable.

### Which field focuses most on building chips and hardware?
- [ ] Information systems
- [x] Computer engineering
- [ ] Software engineering
Why: It joins electrical engineering and computer science.

## Final test

### A chip has $[[N]]$ billion transistors. By Moore's law, about how many will a chip have $[[y]]$ years later?
Given: N = one of 1, 2, 5; y = 4..16 step 2
- [x] $[[N*2^(y/2)]]$ billion
- [ ] $[[N*2^y]]$ billion
- [ ] $[[N + N*y/2]]$ billion
- [ ] $[[N*2^(y/2 - 1)]]$ billion
Why: $[[y/2]]$ doublings: $[[N]] \times 2^{[[y/2]]} = [[N*2^(y/2)]]$ billion.

### By Moore's law, about how many years does it take for transistor counts to grow $[[2^k]]$ times?
Given: k = one of 3, 5, 6, 7, 8, 9, 10
- [x] $[[2*k]]$ years
- [ ] $[[k]]$ years
- [ ] $[[4*k]]$ years
- [ ] $[[2^k]]$ years
Why: $[[2^k]] = 2^{[[k]]}$: [[k]] doublings of 2 years each = [[2*k]] years.

### In which decade [[pick(t, "did Babbage design the Analytical Engine", "did Turing describe the universal machine", "was ENIAC completed", "was the transistor invented", "did the first microprocessor appear", "did the IBM PC launch", "did the World Wide Web go public", "did the modern smartphone appear")]]?
Given: t = 0..7; y = pick(t, 1837, 1936, 1945, 1947, 1971, 1981, 1991, 2007); s = 0..3
- [x] The [[floor(y/10)*10]]s
- [ ] The [[floor(y/10)*10 + pick(s, 10, -10, -20, -30)]]s
- [ ] The [[floor(y/10)*10 + pick(s, 20, 10, -10, -20)]]s
- [ ] The [[floor(y/10)*10 + pick(s, 30, 20, 10, -10)]]s
Why: It happened in [[y]].

### Who is best known for [[pick(t, "the first published algorithm for a machine", "the universal machine model of computation", "inventing the World Wide Web", "designing the Analytical Engine", "building one of the first compilers")]]?
Given: t = 0..4
- [x] [[pick(t, "Ada Lovelace", "Alan Turing", "Tim Berners-Lee", "Charles Babbage", "Grace Hopper")]]
- [ ] [[pick(t, "Alan Turing", "Tim Berners-Lee", "Charles Babbage", "Grace Hopper", "Ada Lovelace")]]
- [ ] [[pick(t, "Tim Berners-Lee", "Charles Babbage", "Grace Hopper", "Ada Lovelace", "Alan Turing")]]
- [ ] [[pick(t, "Charles Babbage", "Grace Hopper", "Ada Lovelace", "Alan Turing", "Tim Berners-Lee")]]
Why: See the timeline in the lesson.

### Which field fits a job [[pick(t, "designing chips and circuit boards", "managing a company's network, servers and user accounts", "leading a team that builds a large banking app", "researching faster algorithms and the limits of computation", "choosing and running the software a hospital uses for its records")]]?
Given: t = 0..4
- [x] [[pick(t, "Computer engineering", "Information technology", "Software engineering", "Computer science", "Information systems")]]
- [ ] [[pick(t, "Information technology", "Software engineering", "Computer science", "Information systems", "Computer engineering")]]
- [ ] [[pick(t, "Software engineering", "Computer science", "Information systems", "Computer engineering", "Information technology")]]
- [ ] [[pick(t, "Computer science", "Information systems", "Computer engineering", "Information technology", "Software engineering")]]
Why: Each field has a different focus: hardware, operations, large software, theory, or organisations.

### ENIAC did about 5,000 additions per second. About how many times faster is a [[g]] GHz core doing one addition per cycle?
Given: g = 1..5
- [x] $[[g*200000]]$ times
- [ ] $[[g*20000]]$ times
- [ ] $[[g*2000000]]$ times
- [ ] $[[g*5000]]$ times
Why: $[[g]] \times 10^9 / 5000 = [[g*200000]]$.

### What made computers small enough for desks and pockets?
- [ ] Vacuum tubes
- [x] Transistors on integrated circuits
- [ ] Punched cards
- [ ] Mechanical gears
Why: Billions of tiny transistors fit on one chip.

### What is Moore's law?
- [x] The observation that transistor counts double about every two years
- [ ] A law of physics about electricity
- [ ] A rule that software doubles in size each year
- [ ] A legal rule for chip makers
Why: An observed trend, now slowing.

### Why is Moore's law slowing?
- [ ] Nobody wants faster computers
- [x] Transistors are approaching the size of a few atoms
- [ ] It was cancelled by law
- [ ] Silicon ran out
Why: Physical limits make further shrinking hard and expensive.

### What was the World Wide Web built on top of?
- [x] The internet, which already existed
- [ ] Smartphones
- [ ] The cloud
- [ ] Mainframe terminals only
Why: The web is one service (pages and links) running over the internet.

### What does a compiler do?
- [ ] Runs programs faster by adding hardware
- [x] Translates a high-level program into machine code
- [ ] Stores files
- [ ] Connects computers
Why: Hopper's early compilers made programming far easier.

### What is cloud computing?
- [ ] Computing with weather data
- [x] Renting computing power and storage in remote data centres over the internet
- [ ] Wireless computing at home
- [ ] Computing without electricity
Why: Companies pay for what they use instead of owning servers.

### What made Turing's 1936 idea important?
- [x] It showed one machine could run any algorithm, given the right program
- [ ] It was the first electronic computer
- [ ] It invented the transistor
- [ ] It created the internet
Why: Every modern general-purpose computer is a universal machine.

### Which field studies running computers and networks for users day to day?
- [ ] Computer science
- [x] Information technology
- [ ] Computer engineering
- [ ] Software engineering
Why: IT keeps systems working for people.
