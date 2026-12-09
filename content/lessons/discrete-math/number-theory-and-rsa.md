---
title: Number theory and cryptography
word: modular arithmetic
week: 14
topic: Number theory and cryptography
tier: hard
minutes: 6
---
## Core idea

Number theory, once called the purest of mathematics, now protects every online payment. The tools are divisibility, the **greatest common divisor**, **modular arithmetic** and primes. Together they give **RSA**, a public-key cipher anyone can use to send you a secret.

## Divisibility and the GCD

$\gcd(a, b)$ is the largest number dividing both; $\text{lcm}(a, b) = \dfrac{ab}{\gcd(a,b)}$. The **Euclidean algorithm** finds the gcd quickly using $\gcd(a, b) = \gcd(b, a \bmod b)$:

$$\gcd(252, 105) = \gcd(105, 42) = \gcd(42, 21) = \gcd(21, 0) = 21$$

## Modular arithmetic

$a \bmod m$ is the remainder when $a$ is divided by $m$, and $a \equiv b \pmod m$ means $m \mid (a - b)$. You can reduce at every step of a sum or product: $(a \cdot b) \bmod m = ((a \bmod m)(b \bmod m)) \bmod m$. This keeps numbers small: the last digit of $7^{100}$ is $7^{100} \bmod 10$. Powers of 7 end in 7, 9, 3, 1, then repeat every 4, so it ends in 1.

The **inverse** of $a$ mod $m$ is the $x$ with $ax \equiv 1 \pmod m$; it exists exactly when $\gcd(a, m) = 1$. For a prime $p$, **Fermat's little theorem** says $a^{p-1} \equiv 1 \pmod p$, so the inverse is $a^{p-2} \bmod p$.

## RSA

1. Pick two large primes $p, q$. Let $n = pq$ and $\varphi = (p-1)(q-1)$.
2. Choose $e$ with $\gcd(e, \varphi) = 1$. Find $d$ with $ed \equiv 1 \pmod{\varphi}$.
3. **Public key** $(n, e)$; **private key** $d$.
4. Encrypt a message $m < n$: $c = m^e \bmod n$. Decrypt: $m = c^d \bmod n$.

Example: $p = 3$, $q = 11$, $n = 33$, $\varphi = 20$, $e = 3$, $d = 7$ (since $21 \equiv 1$). Encrypting $m = 4$: $4^3 = 64 \equiv 31$. Decrypting: $31^7 \bmod 33 = 4$.

Security rests on **factoring** being hard: knowing $n$ you could find $\varphi$ and $d$ only by finding $p$ and $q$, and for 2048-bit $n$ nobody knows how to do that in reasonable time.

## Worked example

Inverse of 3 mod 7: $3^{5} = 243 = 34 \cdot 7 + 5$, so the inverse is 5. Check: $3 \cdot 5 = 15 = 2 \cdot 7 + 1$.

## Recap

- $\gcd(a, b) = \gcd(b, a \bmod b)$; $\text{lcm} = ab/\gcd$.
- Reduce mod $m$ at every step; powers mod $m$ repeat.
- Inverse exists iff $\gcd(a, m) = 1$; mod a prime it's $a^{p-2}$.
- RSA: $n = pq$, $ed \equiv 1 \pmod{(p-1)(q-1)}$, $c = m^e$, $m = c^d \pmod n$.

## Check yourself

### When does $a$ have an inverse mod $m$?
- [x] When $\gcd(a, m) = 1$
- [ ] When $a < m$
- [ ] When $m$ is even
Why: Otherwise $ax$ can never be $1 \bmod m$.

### What is RSA's public key?
- [ ] $(p, q)$
- [x] $(n, e)$
- [ ] $d$
Why: $p$, $q$ and $d$ stay private.

### What makes RSA hard to break?
- [x] Factoring large numbers is believed to be very hard
- [ ] Adding large numbers is slow
- [ ] Nobody knows $n$
Why: Factoring $n$ would reveal $\varphi$ and $d$.

## Final test

### What is $\gcd([[a*g]], [[b*g]])$?
Given: g = 2..15; a = 2..20; b = 2..20
Require: gcd(a, b) == 1 and a != b
- [x] $[[g]]$
- [ ] $[[g*a*b]]$
- [ ] $[[min(a, b)*g]]$
- [ ] $1$
Why: Euclid's algorithm ends at [[g]]: $[[a*g]] = [[a]] \times [[g]]$ and $[[b*g]] = [[b]] \times [[g]]$ with [[a]] and [[b]] sharing no factor.

### What is $\text{lcm}([[a*g]], [[b*g]])$?
Given: g = 2..9; a = 2..9; b = 2..9
Require: gcd(a, b) == 1 and a != b
- [x] $[[a*b*g]]$
- [ ] $[[a*b*g*g]]$
- [ ] $[[g]]$
- [ ] $[[(a + b)*g]]$
Why: $\dfrac{[[a*g]] \times [[b*g]]}{\gcd} = \dfrac{[[a*b*g*g]]}{[[g]]} = [[a*b*g]]$.

### What is $[[a]]^{[[k]]} \bmod [[m]]$?
Given: a = 2..9; k = 2..8; m = 5..13
Require: a != m
- [x] $[[(a^k) % m]]$
- [ ] $[[(a*k) % m]]$
- [ ] $[[((a^k) % m + 1) % m]]$
- [ ] $[[(a % m)*k]]$
Why: $[[a]]^{[[k]]} = [[a^k]] = [[floor(a^k/m)]] \times [[m]] + [[(a^k) % m]]$.

### What is the inverse of [[a]] modulo [[p]]?
Given: p = one of 7, 11, 13; a = 2..12
Require: a < p
- [x] $[[(a^(p - 2)) % p]]$
- [ ] $[[p - a]]$
- [ ] $[[((a^(p - 2)) % p) % (p - 1) + 1]]$
- [ ] $[[(a*a) % p]]$
Why: $[[a]] \times [[(a^(p - 2)) % p]] = [[a*((a^(p - 2)) % p)]] \equiv 1 \pmod{[[p]]}$.

### What is the last digit of $[[a]]^{[[k]]}$?
Given: a = 2..9; k = 10..99
- [x] $[[(a^((k - 1) % 4 + 1)) % 10]]$
- [ ] $[[(a*k) % 10]]$
- [ ] $[[a]]$
- [ ] $[[(a^(k % 4)) % 10]]$
Why: Last digits of powers of [[a]] repeat with period dividing 4, so $[[a]]^{[[k]]}$ ends like $[[a]]^{[[(k - 1) % 4 + 1]]} = [[a^((k - 1) % 4 + 1)]]$.

### RSA with $p = [[p]]$, $q = [[q]]$ and $e = [[e]]$. What is the private key $d$?
Given: t = 0..5; p = pick(t, 5, 3, 5, 7, 5, 11); q = pick(t, 11, 11, 7, 11, 13, 13); e = pick(t, 3, 3, 5, 7, 5, 7)
- [x] $[[pick(t, 27, 7, 5, 43, 29, 103)]]$
- [ ] $[[(p - 1)*(q - 1)]]$
- [ ] $[[p*q - e]]$
- [ ] $[[pick(t, 13, 17, 19, 37, 19, 73)]]$
Why: $\varphi = [[p - 1]] \times [[q - 1]] = [[(p - 1)*(q - 1)]]$, and $[[e]] \times [[pick(t, 27, 7, 5, 43, 29, 103)]] = [[e*pick(t, 27, 7, 5, 43, 29, 103)]] \equiv 1 \pmod{[[(p - 1)*(q - 1)]]}$.

### RSA public key $(n, e) = ([[pick(t, 33, 35)]], [[pick(t, 3, 5)]])$. What is the ciphertext for $m = [[m]]$?
Given: t = 0..1; m = 2..9
- [x] $[[(m^pick(t, 3, 5)) % pick(t, 33, 35)]]$
- [ ] $[[(m*pick(t, 3, 5)) % pick(t, 33, 35)]]$
- [ ] $[[m^pick(t, 3, 5)]]$
- [ ] $[[(m^pick(t, 3, 5) + 1) % pick(t, 33, 35)]]$
Why: $c = [[m]]^{[[pick(t, 3, 5)]]} \bmod [[pick(t, 33, 35)]] = [[m^pick(t, 3, 5)]] \bmod [[pick(t, 33, 35)]] = [[(m^pick(t, 3, 5)) % pick(t, 33, 35)]]$.

### What does the Euclidean algorithm use at each step?
- [x] $\gcd(a, b) = \gcd(b, a \bmod b)$
- [ ] $\gcd(a, b) = a \cdot b$
- [ ] $\gcd(a, b) = \gcd(a + b, b)$
- [ ] Trial division by all primes
Why: The numbers shrink quickly.

### What does $a \equiv b \pmod m$ mean?
- [ ] $a = b$
- [x] $m$ divides $a - b$
- [ ] $a$ divides $b$
- [ ] $a + b = m$
Why: Same remainder when divided by $m$.

### What is $\varphi(n)$ for $n = pq$ with distinct primes $p, q$?
- [ ] $pq$
- [x] $(p - 1)(q - 1)$
- [ ] $p + q$
- [ ] $pq - 1$
Why: It counts numbers below $n$ coprime to $n$.

### What does Fermat's little theorem say for a prime $p$ and $p \nmid a$?
- [x] $a^{p-1} \equiv 1 \pmod p$
- [ ] $a^p \equiv 0 \pmod p$
- [ ] $a^{p} \equiv p$
- [ ] $a \equiv 1 \pmod p$
Why: So $a^{p-2}$ is the inverse of $a$.

### Why must $e$ be coprime to $\varphi$ in RSA?
- [ ] To make encryption faster
- [x] Otherwise $d$, the inverse of $e$ mod $\varphi$, doesn't exist
- [ ] So $e$ is prime
- [ ] It doesn't need to be
Why: Inverses need $\gcd = 1$.

### Why reduce mod $m$ during a long computation?
- [x] The result is the same and numbers stay small
- [ ] It changes the answer
- [ ] Only to save paper
- [ ] Computers can't store big numbers at all
Why: $(ab) \bmod m = ((a \bmod m)(b \bmod m)) \bmod m$.

### Who can decrypt a message encrypted with someone's RSA public key?
- [ ] Anyone with the public key
- [x] Only the holder of the private key $d$
- [ ] Nobody
- [ ] Anyone who knows $n$
Why: That's the point of public-key cryptography.

### What is $\gcd(a, 0)$?
- [x] $a$
- [ ] 0
- [ ] 1
- [ ] Undefined
Why: Every number divides 0, and the largest divisor of $a$ is $a$.
