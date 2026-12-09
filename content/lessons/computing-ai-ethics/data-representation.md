---
title: Data representation
word: binary
week: 2
topic: Data representation
tier: hard
minutes: 6
---
## Core idea

Inside a computer everything is stored as **bits**, 0 or 1. Numbers, text, pictures and sound are all patterns of bits, and the way we choose to read a pattern gives it its meaning. Eight bits make a **byte**.

## Binary and hexadecimal

Binary uses place values that are powers of 2:

| 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|
| 1 | 0 | 1 | 1 | 0 | 1 | 0 | 1 |

$10110101_2 = 128 + 32 + 16 + 4 + 1 = 181$. To convert a number to binary, subtract the largest power of 2 that fits, and repeat.

**Hexadecimal** (base 16) uses digits 0–9 and A–F (A = 10, …, F = 15). One hex digit is exactly 4 bits, so a byte is two hex digits: $1011\,0101_2 = \text{B5}_{16}$. Programmers use hex for colours (`#FF8000`) and memory addresses.

With $n$ bits there are $2^n$ patterns, so unsigned numbers run from 0 to $2^n - 1$ (0–255 for a byte).

## Negative numbers: two's complement

To store $-x$ in $n$ bits, **invert all bits of $x$ and add 1**. For 8 bits, $-5$: $00000101 \to 11111010 \to 11111011$. The top bit acts as the sign, and the range is $-2^{n-1}$ to $2^{n-1} - 1$ (−128 to 127). Ordinary binary addition then works for negative numbers too. Going past the range wraps around: an **overflow**.

## Real numbers: floating point

A `float` or `double` stores a sign, an **exponent** and a **mantissa**, like scientific notation in base 2. Many decimals, such as 0.1, have no exact binary form, so `0.1 + 0.2 == 0.3` is false in most languages.

## Text

**ASCII** gives each character a 7-bit code: `'0'` = 48, `'A'` = 65, `'a'` = 97, so a lowercase letter is its capital + 32. **Unicode** extends this to over 150,000 characters (every script, emoji); **UTF-8** stores ASCII characters in 1 byte and others in 2–4 bytes.

## Images and sound

- An image is a grid of **pixels**. Size = width × height × bits per pixel ÷ 8 bytes. "True colour" uses 24 bits: 8 each for red, green and blue.
- Sound is **sampled**: size = samples per second × bytes per sample × channels × seconds. CD audio: 44,100 samples/s, 16 bits, 2 channels.

## Worked example

A 10-second stereo CD clip: $44{,}100 \times 2 \text{ bytes} \times 2 \times 10 = 1{,}764{,}000$ bytes, about 1.76 MB. A $100 \times 100$ true-colour icon: $100 \times 100 \times 24 / 8 = 30{,}000$ bytes.

## Recap

- Binary place values 1, 2, 4, …; one hex digit = 4 bits.
- $n$ bits: $2^n$ patterns; signed range $-2^{n-1} \dots 2^{n-1} - 1$.
- Two's complement: invert and add 1.
- ASCII 'A' = 65, 'a' = 97; UTF-8 uses 1–4 bytes.
- Image and sound sizes are just multiplications.

## Check yourself

### How many bits are in one hex digit?
- [ ] 2
- [x] 4
- [ ] 8
Why: 16 = $2^4$ values.

### Why is `0.1 + 0.2 == 0.3` false in most languages?
- [x] 0.1 has no exact binary representation
- [ ] Computers can't add decimals
- [ ] The `==` operator is broken
Why: The stored values are a tiny bit off.

### What is the largest unsigned value in one byte?
- [ ] 128
- [x] 255
- [ ] 256
Why: $2^8 - 1$.

## Final test

### What is $[[n]]$ in 8-bit binary?
Given: n = 16..239
- [x] `[["" + floor(n/128)%2 + floor(n/64)%2 + floor(n/32)%2 + floor(n/16)%2 + floor(n/8)%2 + floor(n/4)%2 + floor(n/2)%2 + n%2]]`
- [ ] `[["" + floor((n+1)/128)%2 + floor((n+1)/64)%2 + floor((n+1)/32)%2 + floor((n+1)/16)%2 + floor((n+1)/8)%2 + floor((n+1)/4)%2 + floor((n+1)/2)%2 + (n+1)%2]]`
- [ ] `[["" + floor((n-1)/128)%2 + floor((n-1)/64)%2 + floor((n-1)/32)%2 + floor((n-1)/16)%2 + floor((n-1)/8)%2 + floor((n-1)/4)%2 + floor((n-1)/2)%2 + (n-1)%2]]`
- [ ] `[["" + floor((n+16)/128)%2 + floor((n+16)/64)%2 + floor((n+16)/32)%2 + floor((n+16)/16)%2 + floor((n+16)/8)%2 + floor((n+16)/4)%2 + floor((n+16)/2)%2 + (n+16)%2]]`
Why: Take the largest powers of 2 that fit: their sum is [[n]].

### What is $[[n]]$ in hexadecimal?
Given: n = 17..239
Require: n % 16 != floor(n/16) and n % 16 != 0
- [x] `[[pick(floor(n/16), "0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F") + pick(n%16, "0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F")]]`
- [ ] `[[pick(n%16, "0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F") + pick(floor(n/16), "0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F")]]`
- [ ] `[[pick(floor(n/16) + 1, "0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F") + pick(n%16, "0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F")]]`
- [ ] `[[pick(floor(n/16), "0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F") + pick(n%16 - 1, "0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F")]]`
Why: $[[n]] = [[floor(n/16)]] \times 16 + [[n%16]]$: the first digit is [[floor(n/16)]], the second is [[n%16]] (10–15 are A–F).

### What is $-[[k]]$ in 8-bit two's complement?
Given: k = 1..127
Require: k != 64
- [x] `[["" + floor((256-k)/128)%2 + floor((256-k)/64)%2 + floor((256-k)/32)%2 + floor((256-k)/16)%2 + floor((256-k)/8)%2 + floor((256-k)/4)%2 + floor((256-k)/2)%2 + (256-k)%2]]`
- [ ] `[["" + floor((128+k)/128)%2 + floor((128+k)/64)%2 + floor((128+k)/32)%2 + floor((128+k)/16)%2 + floor((128+k)/8)%2 + floor((128+k)/4)%2 + floor((128+k)/2)%2 + (128+k)%2]]`
- [ ] `[["" + floor((255-k)/128)%2 + floor((255-k)/64)%2 + floor((255-k)/32)%2 + floor((255-k)/16)%2 + floor((255-k)/8)%2 + floor((255-k)/4)%2 + floor((255-k)/2)%2 + (255-k)%2]]`
- [ ] `[["" + floor(k/128)%2 + floor(k/64)%2 + floor(k/32)%2 + floor(k/16)%2 + floor(k/8)%2 + floor(k/4)%2 + floor(k/2)%2 + k%2]]`
Why: Invert the bits of [[k]] and add 1; that is the pattern of $256 - [[k]] = [[256 - k]]$.

### What range can a $[[n]]$-bit two's complement integer hold?
Given: n = one of 4, 6, 8, 10, 12, 16
- [x] $[[-(2^(n-1))]]$ to $[[2^(n-1) - 1]]$
- [ ] $0$ to $[[2^n - 1]]$
- [ ] $[[-(2^(n-1) - 1)]]$ to $[[2^(n-1)]]$
- [ ] $[[-(2^n)]]$ to $[[2^n]]$
Why: Half the $2^{[[n]]} = [[2^n]]$ patterns are negative: $-2^{[[n - 1]]}$ up to $2^{[[n - 1]]} - 1$.

### How much memory does a $[[w]] \times [[h]]$ image with [[b]] bits per pixel need (1 kB = 1000 bytes)?
Given: w = one of 320, 640, 800, 1024; h = one of 240, 480, 600; b = one of 8, 24
- [x] [[w*h*b/8000]] kB
- [ ] [[w*h*b/1000]] kB
- [ ] [[w*h/1000]] kB
- [ ] [[w*h*b/800]] kB
Why: $[[w]] \times [[h]] \times [[b]] \div 8 = [[w*h*b/8]]$ bytes = [[w*h*b/8000]] kB.

### How many megabytes does [[s]] seconds of stereo 16-bit audio at [[r]] samples per second take (1 MB = $10^6$ bytes)?
Given: s = 10..60 step 10; r = one of 8000, 22050, 44100, 48000
- [x] [[r*4*s/1000000]] MB
- [ ] [[r*2*s/1000000]] MB
- [ ] [[r*32*s/1000000]] MB
- [ ] [[r*s/1000000]] MB
Why: Each sample is 2 bytes × 2 channels = 4 bytes: $[[r]] \times 4 \times [[s]] = [[r*4*s]]$ bytes.

### What is the ASCII code of `'[[pick(c, pick(k, "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"), pick(k, "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"))]]'`?
Given: c = 0..1; k = 0..25
- [x] [[65 + 32*c + k]]
- [ ] [[97 - 32*c + k]]
- [ ] [[65 + 32*c + k + 1]]
- [ ] [[48 + k]]
Why: [[pick(c, "Capitals start at 'A' = 65", "Lowercase letters start at 'a' = 97")]], and this is letter number [[k + 1]].

### What is a byte?
- [x] 8 bits
- [ ] 4 bits
- [ ] 16 bits
- [ ] 1000 bits
Why: One byte holds 256 patterns.

### How do you negate a number in two's complement?
- [ ] Flip only the top bit
- [x] Invert all bits, then add 1
- [ ] Subtract it from 100
- [ ] Reverse the bit order
Why: Then ordinary addition works for negatives too.

### What is an overflow?
- [x] A result too big (or small) for the number of bits, which wraps around
- [ ] A full hard disk
- [ ] A floating point rounding error
- [ ] A loop that never ends
Why: In 8 bits, 127 + 1 gives −128.

### Why does UTF-8 use a variable number of bytes?
- [ ] To encrypt text
- [x] ASCII stays 1 byte while other characters use 2–4
- [ ] Every character needs exactly 4 bytes
- [ ] To compress images
Why: English text stays small, every script still fits.

### What are the three parts of a floating point number?
- [ ] Integer, fraction, remainder
- [x] Sign, exponent, mantissa
- [ ] Red, green, blue
- [ ] Byte, word, block
Why: Like scientific notation in base 2.

### How many bits per pixel does 24-bit "true colour" give each of red, green and blue?
- [x] 8
- [ ] 24
- [ ] 3
- [ ] 16
Why: 8 + 8 + 8 = 24, so 256 levels per colour.

### What is the hex colour `#FF0000`?
- [ ] Black
- [ ] Green
- [x] Pure red
- [ ] White
Why: Red = FF (255), green = 00, blue = 00.

### How many characters can 7-bit ASCII code?
- [ ] 256
- [x] 128
- [ ] 65,536
- [ ] 26
Why: $2^7 = 128$.
