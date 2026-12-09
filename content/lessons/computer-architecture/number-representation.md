---
title: Number systems and data representation
word: two's complement
week: 1
topic: Binary and hexadecimal, two's complement, overflow and IEEE 754 floating point
tier: full
minutes: 6
---
## Core idea

Inside a computer everything is bits: numbers, characters, instructions, pixels. What a pattern of bits *means* depends on the agreed representation. The same 8 bits `11111111` are 255 as an unsigned number, −1 in two's complement, and part of a character in UTF-8. Knowing these representations explains overflow bugs, rounding surprises and how hardware does arithmetic.

## Binary and hexadecimal

In base 2, the digit in position $i$ (from 0 on the right) is worth $2^i$: $1101_2 = 8 + 4 + 0 + 1 = 13$. To convert decimal to binary, repeatedly divide by 2 and read the remainders bottom-up. **Hexadecimal** (base 16, digits 0–9 and A–F) is shorthand for binary: each hex digit is exactly 4 bits, so $1011\,0110_2 = \text{B6}_{16} = 182$. An $n$-bit unsigned number ranges from $0$ to $2^n - 1$.

## Two's complement

Signed integers use **two's complement**: the top bit has weight $-2^{n-1}$ instead of $+2^{n-1}$. So 8-bit `10000011` is $-128 + 3 = -125$. To negate a number, **invert all bits and add 1**: $5 = 0000\,0101 \to 1111\,1010 + 1 = 1111\,1011 = -5$. The range is $-2^{n-1}$ to $2^{n-1} - 1$ (8 bits: −128 to 127). The same adder hardware adds signed and unsigned numbers; subtraction is $a + (-b)$.

**Overflow** happens when a result doesn't fit. For signed addition, it occurs exactly when both operands have the same sign and the result's sign differs: $100 + 50$ in 8 bits gives $-106$. A **sign extension** copies the sign bit leftwards when widening a number.

## Floating point (IEEE 754)

Real numbers use scientific notation in base 2: $(-1)^s \times 1.f \times 2^{e}$. A 32-bit **single-precision** float stores 1 **sign** bit, an 8-bit **exponent** stored with a **bias** of 127 (stored value $= e + 127$), and a 23-bit **fraction** $f$ (the leading 1 is implicit). Double precision uses 1 + 11 + 52 bits with bias 1023. Special patterns encode 0, ±∞ and NaN.

Most decimal fractions can't be represented exactly: 0.1 is a repeating binary fraction, so `0.1 + 0.2 != 0.3` in most languages. Compare floats with a tolerance.

## Worked example

$-6.5 = -110.1_2 = -1.101_2 \times 2^2$. Sign 1, stored exponent $2 + 127 = 129 = 1000\,0001_2$, fraction $101000\dots$. Bits: `1 10000001 10100000000000000000000` = `0xC0D00000`.

## Recap

- Positional binary; hex = 4 bits per digit; unsigned range $0 \dots 2^n - 1$.
- Two's complement: top bit $-2^{n-1}$; negate = invert + 1; range $-2^{n-1} \dots 2^{n-1} - 1$.
- Signed overflow: same-sign operands, different-sign result.
- IEEE 754 single: sign, exponent + 127, 23-bit fraction with hidden 1.

## Check yourself

### How do you negate a two's complement number?
- [x] Invert all bits and add 1
- [ ] Flip only the top bit
- [ ] Subtract it from 255
Why: Flipping the top bit gives sign-magnitude instead.

### How many bits does one hex digit represent?
- [ ] 2
- [x] 4
- [ ] 8
Why: $16 = 2^4$.

### What is the exponent bias in single precision?
- [ ] 0
- [x] 127
- [ ] 1023
Why: Double precision uses 1023.

## Final test

### What is the [[pick(t, "unsigned value", "two's complement (signed) value")]] of the 8-bit pattern `[[ "" + floor(x/128)%2 + floor(x/64)%2 + floor(x/32)%2 + floor(x/16)%2 + " " + floor(x/8)%2 + floor(x/4)%2 + floor(x/2)%2 + x%2 ]]`?
Given: t = 0..1; x = 129..250
- [x] [[pick(t, x, x - 256)]]
- [ ] [[pick(t, x - 256, x)]]
- [ ] [[pick(t, 256 - x, -(x - 128))]]
- [ ] [[pick(t, x - 128, 256 - x)]]
Why: [[pick(t, "All bits have positive weights: " + x + ".", "The top bit is worth −128: −128 + " + (x - 128) + " = " + (x - 256) + ".")]]

### What is [[n]] in [[pick(t, "8-bit binary", "hexadecimal")]]?
Given: t = 0..1; n = 17..250; h = floor(n/16); l = n % 16
Require: h != l
- [x] [[pick(t, "" + floor(n/128)%2 + floor(n/64)%2 + floor(n/32)%2 + floor(n/16)%2 + floor(n/8)%2 + floor(n/4)%2 + floor(n/2)%2 + n%2, "0x" + pick(h, "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F") + pick(l, "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"))]]
- [ ] [[pick(t, "" + n%2 + floor(n/2)%2 + floor(n/4)%2 + floor(n/8)%2 + floor(n/16)%2 + floor(n/32)%2 + floor(n/64)%2 + floor(n/128)%2, "0x" + pick(l, "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F") + pick(h, "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"))]]
- [ ] [[pick(t, "" + (1 - floor(n/128)%2) + (1 - floor(n/64)%2) + (1 - floor(n/32)%2) + (1 - floor(n/16)%2) + (1 - floor(n/8)%2) + (1 - floor(n/4)%2) + (1 - floor(n/2)%2) + (1 - n%2), "0x" + floor(n/10) + (n % 10))]]
- [ ] [[pick(t, "" + floor((n + 1)/128)%2 + floor((n + 1)/64)%2 + floor((n + 1)/32)%2 + floor((n + 1)/16)%2 + floor((n + 1)/8)%2 + floor((n + 1)/4)%2 + floor((n + 1)/2)%2 + (n + 1)%2, "0x" + pick((h + 1) % 16, "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F") + pick(l, "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"))]]
Why: [[pick(t, "Write " + n + " as a sum of powers of 2 (128, 64, …, 1).", n + " = " + h + " × 16 + " + l + ", and each value is one hex digit.")]]

### What is −[[n]] as an 8-bit two's complement pattern?
Given: n = 1..127; m = 256 - n
- [x] `[[ "" + floor(m/128)%2 + floor(m/64)%2 + floor(m/32)%2 + floor(m/16)%2 + " " + floor(m/8)%2 + floor(m/4)%2 + floor(m/2)%2 + m%2 ]]`
- [ ] `[[ "1" + floor(n/64)%2 + floor(n/32)%2 + floor(n/16)%2 + " " + floor(n/8)%2 + floor(n/4)%2 + floor(n/2)%2 + n%2 ]]`
- [ ] `[[ "" + (1 - floor(n/128)%2) + (1 - floor(n/64)%2) + (1 - floor(n/32)%2) + (1 - floor(n/16)%2) + " " + (1 - floor(n/8)%2) + (1 - floor(n/4)%2) + (1 - floor(n/2)%2) + (1 - n%2) ]]`
- [ ] `[[ "" + floor(n/128)%2 + floor(n/64)%2 + floor(n/32)%2 + floor(n/16)%2 + " " + floor(n/8)%2 + floor(n/4)%2 + floor(n/2)%2 + n%2 ]]`
Why: Invert the bits of [[n]] and add 1; equivalently, write $256 - [[n]] = [[m]]$ in binary.

### Two 8-bit signed numbers, [[a]] and [[b]], are added. What does the 8-bit result read as, and did signed overflow occur?
Given: a = -128..127; b = -128..127; s = a + b; r = if(s > 127, s - 256, if(s < -128, s + 256, s))
Require: abs(a) > 20 and abs(b) > 20 and s != 0
- [x] [[r]], [[if(s == r, "no overflow", "overflow")]]
- [ ] [[r]], [[if(s == r, "overflow", "no overflow")]]
- [ ] [[if(s == r, -r, s)]], no overflow
- [ ] [[if(s == r, if(r > 0, r - 256, r + 256), s)]], overflow
Why: The true sum is [[s]]; 8 bits hold −128 to 127, so [[if(s == r, "it fits", "it wraps by 256 to " + r)]].

### In IEEE 754 single precision, what is the stored (biased) exponent field of [[ "" + sg*(1 + f/8)*2^e ]]?
Given: sg = one of -1, 1; f = 0..7; e = -4..9
- [x] [[e + 127]]
- [ ] [[e]]
- [ ] [[e + 128]]
- [ ] [[e + 1023]]
Why: $[[ "" + sg*(1 + f/8)*2^e ]] = [[if(sg < 0, "-", "")]][[ "" + (1 + f/8) ]] \times 2^{[[e]]}$, and the stored exponent is $[[e]] + 127 = [[e + 127]]$.

### What range does an n-bit two's complement integer have?
- [ ] $0$ to $2^n - 1$
- [x] $-2^{n-1}$ to $2^{n-1} - 1$
- [ ] $-2^n$ to $2^n$
- [ ] $-(2^{n-1} - 1)$ to $2^{n-1} - 1$
Why: There is one more negative value than positive.

### Why does `0.1 + 0.2 == 0.3` usually give false?
- [ ] A compiler bug
- [x] 0.1 and 0.2 have no exact binary representation, so tiny rounding errors appear
- [ ] Floats can't be added
- [ ] 0.3 is too large
Why: Compare floats with a tolerance.

### What is sign extension?
- [x] Copying the sign bit into the new high bits when widening a signed number
- [ ] Adding a minus sign
- [ ] Making a number positive
- [ ] Doubling the exponent
Why: 8-bit 1111 1011 (−5) becomes 16-bit 1111 1111 1111 1011.

### Why is the leading 1 of a normalised float not stored?
- [ ] It is always 0
- [x] It's always 1, so storing it would waste a bit
- [ ] Hardware forgets it
- [ ] It belongs to the exponent
Why: It's the "hidden bit".

### What is 0xFF in decimal?
- [ ] 15
- [ ] 256
- [x] 255
- [ ] 16
Why: $15 \times 16 + 15$.

### Why do computers use two's complement for signed integers?
- [ ] It is easiest to read
- [x] The same adder works for signed and unsigned numbers, and there is only one zero
- [ ] It saves memory
- [ ] It avoids overflow
Why: Sign-magnitude has +0 and −0 and needs extra logic.

### What does NaN mean in floating point?
- [ ] A very large number
- [x] Not a Number, the result of an invalid operation like 0/0
- [ ] Negative zero
- [ ] A null pointer
Why: IEEE 754 reserves special bit patterns for it.

### How many bits does a double-precision float have?
- [ ] 32
- [x] 64
- [ ] 16
- [ ] 128
Why: 1 sign, 11 exponent, 52 fraction.

### What is the largest 16-bit unsigned value?
- [ ] 32767
- [x] 65535
- [ ] 65536
- [ ] 16
Why: $2^{16} - 1$.

### When can adding two signed numbers overflow?
- [ ] When they have different signs
- [x] Only when they have the same sign and the result's sign differs
- [ ] Never in two's complement
- [ ] Whenever the result is negative
Why: Different signs always give a result in range.
