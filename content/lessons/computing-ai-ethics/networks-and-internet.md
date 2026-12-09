---
title: Networks and the internet
word: protocol
week: 5
topic: Networks and the internet
tier: full
minutes: 5
---
## Core idea

The internet is a network of networks that agree on shared rules called **protocols**. Each protocol does one job, and they stack in **layers**: a web page travels inside HTTP, inside TCP, inside IP, over Wi-Fi or cable.

## The layers

| Layer | Job | Examples |
|---|---|---|
| Application | what the program wants | HTTP, DNS, email (SMTP) |
| Transport | between programs, using **ports** | TCP, UDP |
| Internet | between machines, by **IP address** | IPv4, IPv6 |
| Link | across one physical link | Ethernet, Wi-Fi |

- **IP** splits data into **packets** and routes them across networks. An IPv4 address is 32 bits (about 4.3 billion addresses, like `192.168.1.10`); IPv6 uses 128 bits.
- **TCP** makes a reliable connection: it numbers packets, resends lost ones and puts them in order. **UDP** just sends, faster but with no guarantees: good for live video calls and games, where late data is useless.
- A network written as `/24` keeps the first 24 bits for the network, leaving $2^{8} - 2 = 254$ addresses for devices.

## How a web page loads

1. **DNS**: the browser asks DNS servers to turn `example.com` into an IP address.
2. **TCP connection** to that address, port 443.
3. **TLS handshake**: the two sides agree on encryption keys (this is the S in HTTPS).
4. **HTTP request**: `GET /index.html`.
5. **HTTP response**: a status code and the page.
6. The browser **renders** the page and repeats for images, styles and scripts.

Status codes: **200** OK, **301** moved permanently, **403** forbidden, **404** not found, **500** server error.

## Security basics

**Encryption** scrambles data so only key holders can read it. **Symmetric** encryption uses one shared key (fast). **Public-key** encryption uses a public key to lock and a private key to unlock, so strangers can set up a shared key safely: that's what TLS does. Each extra bit of key length doubles the number of keys an attacker must try.

## Worked example

Downloading a 200 MB file over a 50 Mbit/s link: $200 \times 8 = 1600$ Mbit, $1600 / 50 = 32$ s. Bytes vs bits is the usual trap.

## Recap

- Application → transport → internet → link.
- TCP reliable, UDP fast; IP routes packets.
- DNS → TCP → TLS → HTTP request → response → render.
- 200, 301, 403, 404, 500.
- Public-key crypto sets up a shared key.

## Check yourself

### What does DNS do?
- [x] Turns domain names into IP addresses
- [ ] Encrypts web pages
- [ ] Sends emails
Why: Like a phone book for the internet.

### How many bits is an IPv4 address?
- [ ] 16
- [x] 32
- [ ] 128
Why: IPv6 uses 128.

### What does the S in HTTPS add?
- [x] Encryption with TLS
- [ ] Speed
- [ ] Search
Why: S = secure.

## Final test

### How long does it take to download a [[F]] MB file over a [[B]] Mbit/s connection?
Given: F = 10..500 step 10; B = one of 10, 25, 50, 100
- [x] [[round(F*8/B, 2)]] s
- [ ] [[round(F/B, 2)]] s
- [ ] [[round(F/(8*B), 3)]] s
- [ ] [[round(F*B/8, 2)]] s
Why: [[F]] MB = [[F*8]] Mbit; $[[F*8]] / [[B]] \approx [[round(F*8/B, 2)]]$ s.

### How many device addresses does a `/[[n]]` IPv4 network have (excluding the network and broadcast addresses)?
Given: n = 20..30
- [x] [[2^(32 - n) - 2]]
- [ ] [[2^n - 2]]
- [ ] [[2^(32 - n)]]
- [ ] [[32 - n]]
Why: $32 - [[n]] = [[32 - n]]$ bits are left: $2^{[[32 - n]]} - 2 = [[2^(32 - n) - 2]]$.

### A server replies with status code [[pick(t, "200", "301", "403", "404", "500")]]. What does it mean?
Given: t = 0..4
- [x] [[pick(t, "OK: here is the page", "The page has moved permanently to another address", "Forbidden: you may not see this page", "Not found: there is no such page", "The server itself had an error")]]
- [ ] [[pick(t, "The page has moved permanently to another address", "Forbidden: you may not see this page", "Not found: there is no such page", "The server itself had an error", "OK: here is the page")]]
- [ ] [[pick(t, "Forbidden: you may not see this page", "Not found: there is no such page", "The server itself had an error", "OK: here is the page", "The page has moved permanently to another address")]]
- [ ] [[pick(t, "Not found: there is no such page", "The server itself had an error", "OK: here is the page", "The page has moved permanently to another address", "Forbidden: you may not see this page")]]
Why: 2xx success, 3xx redirect, 4xx the client's problem, 5xx the server's problem.

### Which transport protocol suits [[pick(t, "a live video call", "loading a web page", "downloading a software update", "a fast online multiplayer game", "sending an email", "live radio streaming")]] best?
Given: t = 0..5
- [x] [[pick(t, "UDP", "TCP", "TCP", "UDP", "TCP", "UDP")]]
- [ ] [[pick(t, "TCP", "UDP", "UDP", "TCP", "UDP", "TCP")]]
- [ ] DNS
- [ ] IP alone, with no transport protocol
Why: [[pick(t, "Late video is useless, so speed beats resending", "Every byte must arrive correctly and in order", "Every byte must arrive correctly and in order", "Late positions are useless, so speed beats resending", "Every byte must arrive correctly and in order", "Late audio is useless, so speed beats resending")]].

### When a browser loads a page, what happens right after the [[pick(k, "DNS lookup", "TCP connection is opened", "TLS handshake", "HTTP request is sent", "HTTP response arrives")]]?
Given: k = 0..4
- [x] [[pick(k, "A TCP connection is opened", "The TLS handshake", "The HTTP request is sent", "The server sends the HTTP response", "The browser renders the page")]]
- [ ] [[pick(k, "The HTTP request is sent", "The DNS lookup", "The browser renders the page", "The TLS handshake", "A TCP connection is opened")]]
- [ ] [[pick(k, "The browser renders the page", "The server sends the HTTP response", "The DNS lookup", "The browser renders the page", "The DNS lookup")]]
- [ ] [[pick(k, "The TLS handshake", "The browser renders the page", "A TCP connection is opened", "A TCP connection is opened", "The TLS handshake")]]
Why: The order is DNS → TCP → TLS → HTTP request → HTTP response → render.

### How many times more possible keys does a [[n + k]]-bit key have than a [[n]]-bit key?
Given: n = one of 56, 64, 128; k = one of 3, 5, 6, 7, 8, 9, 10
- [x] [[2^k]] times
- [ ] [[k]] times
- [ ] [[2*k]] times
- [ ] [[k^2]] times
Why: Each extra bit doubles the count: $2^{[[k]]} = [[2^k]]$.

### Why does TCP number its packets?
- [x] So lost packets can be resent and all put back in order
- [ ] To encrypt them
- [ ] To find the IP address
- [ ] To make them smaller
Why: Packets can take different routes and arrive out of order.

### What is a port number for?
- [ ] Finding the right machine
- [x] Finding the right program on a machine
- [ ] Measuring speed
- [ ] Storing passwords
Why: Port 443 is HTTPS, port 25 SMTP, and so on.

### What problem does public-key encryption solve?
- [ ] Making data smaller
- [x] Agreeing on a secret key with someone you've never met, over an open network
- [ ] Finding IP addresses
- [ ] Speeding up downloads
Why: Anyone can lock with the public key; only the private key unlocks.

### Why was IPv6 introduced?
- [x] IPv4's 4.3 billion addresses were running out
- [ ] IPv4 was too slow
- [ ] IPv4 had no encryption at all
- [ ] To replace DNS
Why: IPv6's 128 bits give a practically unlimited supply.

### What is a packet?
- [ ] A whole file
- [x] A small chunk of data with addressing information
- [ ] A cable
- [ ] A web page
Why: Data is split into packets that travel independently.

### Which layer does Wi-Fi belong to?
- [ ] Application
- [ ] Transport
- [ ] Internet
- [x] Link
Why: It moves data across one physical (radio) link.

### Is the internet the same as the web?
- [ ] Yes
- [x] No: the web is one service running over the internet
- [ ] No: the internet runs over the web
- [ ] Only on phones
Why: Email, games and video calls also use the internet.

### What is symmetric encryption?
- [x] Encryption where both sides use the same secret key
- [ ] Encryption with a public and a private key
- [ ] Encryption that can't be undone
- [ ] Compression
Why: It's fast, so TLS uses it once a key is agreed.
