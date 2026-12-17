---
title: Measurement uncertainty
word: uncertainty budget
week: 3
topic: Measurement uncertainty
tier: full
minutes: 9
---
## Core idea

A measurement result is incomplete without its **uncertainty**: a range within which the true value is believed to lie, with a stated confidence. "25.012 ± 0.003 mm (k = 2)" tells a user how far to trust the number. The international method is the **GUM** (Guide to the Expression of Uncertainty in Measurement): list every source, express each as a standard uncertainty, combine them, and expand.

## Standard uncertainties

- **Type A** (from statistics of repeated readings): u = s/√n, the standard deviation of the mean.
- **Type B** (from other information: certificates, resolution, specifications):
  - **Rectangular** distribution (equally likely anywhere within ±a, e.g. resolution or a "±" spec): u = a/√3. For resolution r, a = r/2, so u = r/√12.
  - **Normal** from a certificate giving U at k = 2: u = U/2.
  - **Triangular** (values near the centre more likely): u = a/√6.

## Combining

For a result that is a sum of independent inputs, the **combined standard uncertainty** is the root-sum-square: u_c = √(u₁² + u₂² + …).

For a general function y = f(x₁, x₂, …), each input contributes its **sensitivity coefficient** c_i = ∂f/∂x_i: u_c = √Σ(c_i·u_i)². Handy cases:
- y = x₁ + x₂ or x₁ − x₂: absolute uncertainties combine.
- y = x₁·x₂ or x₁/x₂: **relative** uncertainties combine: u_y/y = √((u₁/x₁)² + (u₂/x₂)²).
- y = xⁿ: u_y/y = |n|·u_x/x.

## Expanded uncertainty

U = k·u_c. With k = 2, about 95% confidence (for a roughly normal result). Report: result ± U, with k stated.

## The uncertainty budget

A table listing each source, its value, distribution, divisor, standard uncertainty, sensitivity coefficient and contribution. It shows which source dominates, so you know where improvement pays off (often temperature or the reference standard).

## Decision rules

Near a tolerance limit, uncertainty matters: a part measured at 10.004 mm with U = 0.006 mm against a 10.005 mm upper limit could truly be out of tolerance. **Guard bands** shrink the acceptance zone by U to avoid accepting bad parts (ISO 14253-1).

## Example

Micrometer: repeatability s = 1.2 µm from 5 readings → u_A = 0.54 µm. Resolution 1 µm → u = 1/√12 = 0.29 µm. Calibration certificate U = 2 µm (k = 2) → 1.0 µm. Temperature ±1 µm rectangular → 0.58 µm. u_c = √(0.54² + 0.29² + 1.0² + 0.58²) = 1.31 µm; U = 2.6 µm (k = 2).

## Recap

- Type A: s/√n. Type B: rectangular a/√3, resolution r/√12, certificate U/k, triangular a/√6.
- u_c = √Σ(c_i u_i)²; relative uncertainties for products and quotients.
- U = k·u_c, k = 2 ≈ 95%.
- Budgets show the dominant source; guard bands at tolerance limits.

## Check yourself

### What is the standard uncertainty for a resolution of r?
- [x] r/√12
- [ ] r
- [ ] r/2
Why: Rectangular ±r/2 → (r/2)/√3.

### What confidence does k = 2 roughly give?
- [x] About 95%
- [ ] About 68%
- [ ] About 99.9%
Why: For a normal distribution.

## Final test

### [[n]] repeated readings have standard deviation [[s]] µm. What is the Type A standard uncertainty?
Given: n = one of 4, 5, 9, 10, 16, 25; s = one of 0.8, 1.2, 2, 3, 5
- [x] [[round(s/sqrt(n), 3)]] µm
- [ ] [[s]] µm
- [ ] [[round(s/n, 3)]] µm
- [ ] [[round(s*sqrt(n), 3)]] µm
Why: u = s/√n.

### Uncertainty sources have standard uncertainties [[a]], [[b]] and [[c]] µm. What are u_c and U (k = 2)?
Given: a = one of 0.3, 0.5, 0.8, 1; b = one of 0.4, 0.6, 1, 1.5; c = one of 0.2, 0.5, 0.9, 2
- [x] u_c = [[round(sqrt(a^2 + b^2 + c^2), 3)]] µm; U = [[round(2*sqrt(a^2 + b^2 + c^2), 3)]] µm
- [ ] u_c = [[a + b + c]] µm; U = [[2*(a + b + c)]] µm
- [ ] u_c = [[round(sqrt(a^2 + b^2 + c^2), 3)]] µm; U = [[round(sqrt(a^2 + b^2 + c^2), 3)]] µm
- [ ] u_c = [[round((a + b + c)/3, 3)]] µm; U = [[round(2*(a + b + c)/3, 3)]] µm
Why: Root-sum-square, then × 2.

### A spec says ±[[a]] µm with no other information (rectangular). A certificate gives U = [[u]] µm at k = 2. What standard uncertainties do they give?
Given: a = one of 1, 2, 3, 5; u = one of 0.5, 1, 2, 4
- [x] [[round(a/sqrt(3), 3)]] µm and [[u/2]] µm
- [ ] [[a]] µm and [[u]] µm
- [ ] [[round(a/sqrt(12), 3)]] µm and [[u/2]] µm
- [ ] [[round(a/sqrt(3), 3)]] µm and [[u*2]] µm
Why: Rectangular a/√3; certificate U/k.

### Area A = L × W with L = [[l]] ± [[ul]] mm and W = [[w]] ± [[uw]] mm (standard uncertainties). What is the relative standard uncertainty of A?
Given: l = one of 50, 100, 200; ul = one of 0.01, 0.02, 0.05; w = one of 20, 40, 80; uw = one of 0.01, 0.02, 0.04
- [x] [[round(sqrt((ul/l)^2 + (uw/w)^2)*100, 4)]]%
- [ ] [[round((ul/l + uw/w)*100, 4)]]%
- [ ] [[round(sqrt(ul^2 + uw^2), 4)]]%
- [ ] [[round(sqrt((ul/l)^2 + (uw/w)^2), 6)]]%
Why: For products, relative uncertainties add in quadrature.

### A part measures [[x]] mm with U = [[u]] mm. The upper limit is [[ul]] mm. With guard banding (acceptance limit = limit − U), is it accepted?
Given: x = one of 10.001, 10.002, 10.004, 10.006; u = one of 0.002, 0.003, 0.005; ul = one of 10.005, 10.008, 10.01
- [x] [[if(x <= ul - u, "Accepted", "Not accepted")]]: acceptance limit [[round(ul - u, 3)]] mm
- [ ] [[if(x <= ul - u, "Not accepted", "Accepted")]]: acceptance limit [[round(ul - u, 3)]] mm
- [ ] [[if(x <= ul, "Accepted", "Not accepted")]]: acceptance limit [[ul]] mm
- [ ] [[if(x <= ul + u, "Accepted", "Not accepted")]]: acceptance limit [[round(ul + u, 3)]] mm
Why: Guard banding shrinks the zone by U.

### What does a measurement uncertainty express?
- [x] A range in which the true value is believed to lie, with a stated confidence
- [ ] The error, known exactly
- [ ] The resolution
- [ ] The tolerance
Why: The true value is never known exactly.

### What is a Type A evaluation?
- [x] Uncertainty from statistical analysis of repeated readings
- [ ] Uncertainty from certificates
- [ ] Uncertainty from resolution
- [ ] A type of instrument
Why: u = s/√n.

### What is a Type B evaluation?
- [x] Uncertainty from information other than repeated readings
- [ ] Uncertainty from statistics only
- [ ] A bias correction
- [ ] A type of error
Why: Specs, certificates, resolution.

### What is the GUM?
- [x] The international guide to expressing measurement uncertainty
- [ ] A gauge type
- [ ] A calibration lab
- [ ] A unit of length
Why: Guide to the Expression of Uncertainty in Measurement.

### What is a sensitivity coefficient?
- [x] How much the result changes per unit change of an input
- [ ] The resolution
- [ ] The coverage factor
- [ ] The tolerance
Why: ∂f/∂x_i.

### Why make an uncertainty budget?
- [x] To see which source dominates and where improvement helps most
- [ ] To hide errors
- [ ] To set the tolerance
- [ ] It's decoration
Why: Focus effort.

### How do uncertainties combine for y = x²?
- [x] The relative uncertainty doubles: u_y/y = 2u_x/x
- [ ] It stays the same
- [ ] It halves
- [ ] It squares the absolute uncertainty
Why: |n| × relative uncertainty.

### Why use guard bands?
- [x] To avoid accepting parts that might actually be out of tolerance
- [ ] To accept more parts
- [ ] To increase uncertainty
- [ ] To speed up inspection
Why: ISO 14253-1.

### What is the coverage factor k?
- [x] The multiplier turning combined standard uncertainty into expanded uncertainty
- [ ] The number of readings
- [ ] The sensitivity coefficient
- [ ] The resolution
Why: U = k·u_c.

### Why are independent uncertainties combined by root-sum-square, not simple addition?
- [x] Independent errors rarely all reach their maximum in the same direction
- [ ] It's always larger
- [ ] It's tradition
- [ ] Simple addition is impossible
Why: They partly cancel statistically.
