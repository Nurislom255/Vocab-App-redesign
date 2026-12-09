---
title: Intellectual property and cybercrime
word: intellectual property
week: 13
topic: Intellectual property and cybercrime
tier: full
minutes: 5
---
## Core idea

Software, music and designs are easy to copy, so the law gives creators **intellectual property** rights. Computers are also easy to attack, so laws define **cybercrime**. Every engineer needs to know what they may reuse and what they must never do.

## Kinds of intellectual property

| Type | Protects | How long |
|---|---|---|
| **Copyright** | creative works: code, text, music, images | automatic; typically the author's life + 50–70 years |
| **Patent** | a new, inventive, useful invention | about 20 years, after an application |
| **Trademark** | names and logos that identify a brand | as long as it is used and renewed |
| **Trade secret** | confidential know-how, like a recipe | as long as it stays secret |

Code is protected by copyright the moment it's written; ideas and algorithms themselves are not.

## Licences

A **licence** says how others may use a work. **Proprietary** licences restrict copying. **Open-source** licences allow reuse: **MIT** (keep the notice) or **GPL** (share alike). **Creative Commons** licences for content combine options: **BY** (give credit), **SA** (share alike), **NC** (non-commercial only), **ND** (no changes).

## Plagiarism

**Plagiarism** is presenting someone else's work as your own: copied code, text or ideas without credit. Submitting AI-generated text as your own work, when the rules require disclosure, counts too.

## Cybercrime

- **Unauthorised access** ("hacking") is a crime even if you "only looked". **Ethical (white-hat) hackers** test systems only with written permission.
- **Malware**: a **virus** attaches to files; a **worm** spreads by itself across networks; a **trojan** hides inside a harmless-looking program; **ransomware** encrypts files and demands payment.
- **Phishing** tricks people into revealing passwords; **DDoS** floods a service from many machines.
- The **Budapest Convention** (2001) is the main international treaty on cybercrime.

## Passwords and brute force

With an alphabet of $c$ symbols and length $L$ there are $c^L$ passwords. Each extra character multiplies the work for an attacker by $c$, so length matters most.

## Worked example

A 4-digit PIN has $10^4 = 10{,}000$ options. A guessing tool trying 100 per second needs at most 100 seconds, so devices lock after a few wrong tries.

## Recap

- Copyright (automatic), patent (applied for, about 20 years), trademark, trade secret.
- MIT, GPL, Creative Commons BY/SA/NC/ND.
- Unauthorised access is a crime; malware, phishing, DDoS.
- $c^L$ passwords: longer is stronger.

## Check yourself

### Do you need to register code to get copyright?
- [ ] Yes
- [x] No, it's automatic
- [ ] Only for open source
Why: Copyright exists as soon as the work is created.

### What does CC BY require?
- [x] Giving credit to the creator
- [ ] Non-commercial use only
- [ ] No changes
Why: BY = attribution.

### Is looking around a system you broke into without changing anything legal?
- [ ] Yes
- [x] No, unauthorised access itself is a crime
- [ ] Only at night
Why: Permission is what matters.

## Final test

### How many possible passwords of length [[L]] use only [[pick(t, "digits (10 symbols)", "lowercase letters (26 symbols)")]]?
Given: t = 0..1; L = 3..6
- [x] [[pick(t, 10, 26)^L]]
- [ ] [[pick(t, 10, 26)*L]]
- [ ] [[pick(t, 10, 26)^(L - 1)]]
- [ ] [[L^2*pick(t, 10, 26)]]
Why: $[[pick(t, 10, 26)]]^{[[L]]} = [[pick(t, 10, 26)^L]]$.

### A [[L]]-digit PIN is attacked at [[r]] guesses per second. At most how long does it take?
Given: L = 4..8; r = one of 10, 100, 1000
- [x] [[10^L/r]] s
- [ ] [[10^L*r]] s
- [ ] [[L*10/r]] s
- [ ] [[10^(L - 1)/r]] s
Why: $10^{[[L]]} = [[10^L]]$ PINs ÷ [[r]] per second = [[10^L/r]] s.

### Which kind of intellectual property protects [[pick(t, "a company's logo", "a novel or a program's source code", "a new method for compressing video, registered with a patent office", "a secret recipe that is never published")]]?
Given: t = 0..3
- [x] [[pick(t, "Trademark", "Copyright", "Patent", "Trade secret")]]
- [ ] [[pick(t, "Copyright", "Patent", "Trade secret", "Trademark")]]
- [ ] [[pick(t, "Patent", "Trade secret", "Trademark", "Copyright")]]
- [ ] [[pick(t, "Trade secret", "Trademark", "Copyright", "Patent")]]
Why: Brands → trademark; creative works → copyright; inventions → patent; confidential know-how → trade secret.

### Is this allowed: [[pick(t, "using an MIT-licensed library in your closed-source app", "using a CC BY-NC photo in a paid advert", "using a CC BY photo on your blog with the photographer credited", "sharing copies of a proprietary game with friends", "editing a CC BY-ND image and publishing your version")]]?
Given: t = 0..4
- [x] [[pick(t, "Yes, if you keep the copyright notice", "No: NC allows non-commercial use only", "Yes: BY only requires credit", "No: the licence forbids copying", "No: ND forbids changes")]]
- [ ] [[pick(t, "No: open-source code can't go into closed apps", "Yes, if you credit the photographer", "No: you must also pay a fee", "Yes, if you don't charge for it", "Yes, if you credit the creator")]]
- [ ] [[pick(t, "Yes, but your app must become open source", "Yes: adverts count as fair use", "No: blogs can't use photos", "Yes, if you bought the game", "Yes: ND only forbids selling")]]
- [ ] Only if the creator has died
Why: Read the licence: MIT keeps a notice; BY credit; NC non-commercial; ND no changes.

### What is this attack: [[pick(t, "an email pretending to be your bank asks for your password", "malware encrypts your files and demands payment", "a website is flooded with traffic from thousands of machines", "a program copies itself across a network without any user action", "a free game download secretly opens a backdoor")]]?
Given: t = 0..4
- [x] [[pick(t, "Phishing", "Ransomware", "DDoS", "A worm", "A trojan")]]
- [ ] [[pick(t, "Ransomware", "DDoS", "A worm", "A trojan", "Phishing")]]
- [ ] [[pick(t, "DDoS", "A worm", "A trojan", "Phishing", "Ransomware")]]
- [ ] [[pick(t, "A worm", "A trojan", "Phishing", "Ransomware", "DDoS")]]
Why: Each attack works differently: deception, extortion, flooding, self-spreading, or hiding inside a program.

### An author died in [[Y]]. With a copyright term of life + [[k]] years, in which year does the work enter the public domain (on 1 January)?
Given: Y = 1900..1960; k = one of 50, 70
- [x] [[Y + k + 1]]
- [ ] [[Y + k]]
- [ ] [[Y + 120 - k + 1]]
- [ ] [[Y + 20]]
Why: Protection runs to the end of [[Y + k]], so the work is free from 1 January [[Y + k + 1]].

### Are ideas and algorithms protected by copyright?
- [ ] Yes
- [x] No, only their particular expression (the actual code or text)
- [ ] Only in Europe
- [ ] Only for 5 years
Why: Others may write their own code for the same idea.

### What is a white-hat hacker?
- [x] A security tester who works only with permission
- [ ] A criminal hacker
- [ ] A hacker who wears white
- [ ] Anyone who writes code
Why: Permission separates testing from crime.

### What is plagiarism?
- [ ] Copying with credit
- [x] Presenting someone else's work as your own
- [ ] Using open-source code
- [ ] Writing a summary
Why: Credit and honesty are what matter.

### What is the difference between a virus and a worm?
- [x] A virus attaches to files and needs them to run; a worm spreads by itself
- [ ] They are the same
- [ ] A worm only infects phones
- [ ] A virus spreads only by email
Why: Worms can spread across a whole network quickly.

### Why does password length matter so much?
- [ ] Long passwords are easier to remember
- [x] Each extra character multiplies the number of possibilities
- [ ] Short passwords are illegal
- [ ] It doesn't
Why: $c^L$ grows exponentially with $L$.

### What does a patent require?
- [ ] Nothing: it's automatic
- [x] An application for an invention that is new, inventive and useful
- [ ] A logo
- [ ] Keeping it secret
Why: In exchange, the invention is published.

### What is the Budapest Convention?
- [x] The main international treaty on cybercrime
- [ ] A copyright licence
- [ ] A programming standard
- [ ] A privacy law
Why: Signed in 2001 to help countries cooperate.

### Is submitting AI-written text as your own essay plagiarism?
- [ ] Never
- [x] Yes, when the rules require you to disclose it and you don't
- [ ] Only if it has errors
- [ ] Only for code
Why: It presents work you didn't do as your own.
