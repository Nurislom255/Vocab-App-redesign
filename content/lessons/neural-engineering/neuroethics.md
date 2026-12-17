---
title: Neuroethics and future directions
word: neuroethics
week: 14
topic: Neuroethics and future directions
tier: full
minutes: 8
---
## Core idea

Neural data may reveal thoughts, moods and health, and stimulation may change behaviour. **Neuroethics** asks how to develop and use these technologies so they respect people's privacy, autonomy and identity, and are fair and safe. Engineers make many of these choices in design.

## Key issues

- **Mental privacy**: neural signals can reveal more than intended (attention, emotion, disease risk). Some places now treat neural data as specially protected personal data.
- **Informed consent**: implant trials involve people who may have limited ways to communicate (locked-in patients); consent must be ongoing and understandable. Risks such as surgery, infection and device failure must be explained.
- **Autonomy and agency**: if a BCI acts on a decoded intention, who is responsible for a wrong action: the user, the decoder or the maker? Systems should let users confirm or veto actions.
- **Identity and personality**: a small number of DBS patients report feeling "not themselves" or show impulsivity; closed-loop devices change the brain without the person's conscious choice.
- **Abandonment**: when a company fails or a trial ends, implanted users may lose support, spare parts or the device itself. Plans for long-term care should exist before implantation.
- **Security**: wireless implants must be protected against hacking ("brainjacking") that could change stimulation or steal data.
- **Justice and access**: devices are expensive; who gets them? Training data from limited groups can make decoders work worse for others.
- **Enhancement**: using neurotechnology to improve healthy people (attention, memory) raises fairness and coercion concerns (e.g. at work or in the military).

## Consumer neurotechnology

EEG headbands and focus trackers collect neural data outside medical rules, and their terms may allow data sale.

## Future directions

High-channel-count wireless implants with thousands of electrodes, flexible and biodegradable materials, ultrasound and optical interfaces, speech-decoding BCIs, AI decoders that adapt continuously, and closed-loop therapies for depression and epilepsy. Each increases benefit and the stakes of the issues above.

## Responsible design checklist

Collect only what's needed; process on-device; encrypt and authenticate wireless links; give users control and a veto; test across diverse users; plan for long-term support; and involve patients and ethicists early.

## Example

A consumer EEG headband records 4 channels at 256 Hz with 16 bits per sample. One hour is 4 × 256 × 3600 × 16 bits ≈ 59 Mbit ≈ 7.4 MB: easy to upload, store and analyse for things the user never agreed to.

## Recap

- Mental privacy, consent, autonomy and responsibility, identity, abandonment, security, justice, enhancement.
- Consumer devices collect neural data outside medical regulation.
- Future: more channels, new materials and modalities, AI decoders, closed-loop therapy.
- Design: data minimisation, on-device processing, encryption, user veto, diverse testing, long-term support.

## Check yourself

### What is "brainjacking"?
- [x] Malicious hacking of a neural implant
- [ ] Stealing a device from a lab
- [ ] A BCI decoding error
Why: Wireless implants need security.

### Why plan long-term support before implanting a device?
- [x] Users may lose support or parts if a company fails or a trial ends
- [ ] To reduce surgery time
- [ ] To improve decoding accuracy
Why: The abandonment problem.

## Final test

### A headband records [[c]] channels at [[f]] Hz and [[b]] bits for [[h]] hours. How much data is that?
Given: c = one of 1, 2, 4, 8; f = one of 128, 250, 256, 500; b = one of 12, 16, 24; h = one of 1, 8
- [x] [[round(c*f*b*h*3600/8/1000000, 2)]] MB
- [ ] [[round(c*f*b*h*3600/1000000, 2)]] MB
- [ ] [[round(c*f*b*h/8/1000000, 4)]] MB
- [ ] [[round(c*f*h*3600/1000000, 2)]] MB
Why: channels × rate × bits × seconds ÷ 8 bits per byte.

### A decoder is [[a]]% accurate for the group it was trained on and [[b]]% for an under-represented group. What is the accuracy gap, and how many more errors per 100 decisions does the second group suffer?
Given: a = one of 90, 92, 95, 97; b = one of 75, 80, 85, 88
- [x] [[a - b]] points; [[a - b]] more errors
- [ ] [[a - b]] points; [[100 - b]] more errors
- [ ] [[round(a/b, 2)]] points; [[a - b]] more errors
- [ ] [[a + b - 100]] points; [[100 - a]] more errors
Why: Errors per 100 = 100 − accuracy, so the difference is [[a - b]].

### Which ethical issue is raised by [[pick(t, "a company going bankrupt and stopping support for implanted users", "an EEG headband selling inferred mood data", "a DBS patient feeling 'not myself' after stimulation", "a BCI acting on a misdecoded intention and causing harm", "an attacker changing an implant's stimulation wirelessly", "only wealthy patients being able to afford implants")]]?
Given: t = 0..5
- [x] [[pick(t, "Abandonment", "Mental privacy", "Identity and personality", "Responsibility and agency", "Security", "Justice and access")]]
- [ ] [[pick(t, "Security", "Abandonment", "Justice and access", "Mental privacy", "Identity and personality", "Responsibility and agency")]]
- [ ] [[pick(t, "Enhancement", "Identity and personality", "Mental privacy", "Justice and access", "Enhancement", "Security")]]
Why: Each scenario maps to a key issue.

### A device sends [[r]] kbit/s of raw neural data. Processing on the device and sending only [[f]] decoded features of [[b]] bits [[n]] times per second instead reduces the data by what factor?
Given: r = one of 500, 1000, 4000; f = one of 2, 4, 10; b = one of 8, 16, 32; n = one of 10, 20, 50
- [x] [[round(r*1000/(f*b*n), 1)]]
- [ ] [[round(f*b*n/(r*1000), 5)]]
- [ ] [[round(r/(f*b*n), 3)]]
- [ ] [[f*b*n]]
Why: [[r*1000]] ÷ ([[f]] × [[b]] × [[n]]) bit/s.

### Which design measure [[pick(t, "keeps raw data inside the implant", "protects wireless links from attackers", "lets the user cancel an action before it happens", "checks performance across many kinds of users", "collects only the data needed")]]?
Given: t = 0..4
- [x] [[pick(t, "On-device processing", "Encryption and authentication", "A user veto", "Diverse testing", "Data minimisation")]]
- [ ] [[pick(t, "A user veto", "On-device processing", "Diverse testing", "Data minimisation", "Encryption and authentication")]]
- [ ] [[pick(t, "Diverse testing", "A user veto", "Data minimisation", "Encryption and authentication", "On-device processing")]]
Why: Each measure targets one risk.

### What is neuroethics?
- [x] The study of ethical issues in neuroscience and neurotechnology
- [ ] The study of nerve anatomy
- [ ] A type of decoder
- [ ] A safety standard for batteries
Why: Privacy, autonomy, identity, fairness.

### Why is neural data especially sensitive?
- [x] It can reveal moods, attention and health beyond what the user meant to share
- [ ] It is always very large
- [ ] It is not personal
- [ ] It can't be stored
Why: Mental privacy.

### Why is informed consent difficult for locked-in patients?
- [x] They may have very limited ways to communicate their wishes
- [ ] They can't take part in trials
- [ ] They always refuse
- [ ] Consent isn't needed for them
Why: Consent must be ongoing and understandable.

### What is an ethical concern about cognitive enhancement?
- [x] Fairness and pressure (coercion) to use it, e.g. at work
- [ ] It always fails
- [ ] It only affects patients
- [ ] It is too cheap
Why: It may widen inequality.

### Why can consumer neurotechnology be risky?
- [x] It collects neural data outside medical regulation, possibly for sale
- [ ] It always needs surgery
- [ ] It can't record EEG
- [ ] It is strictly regulated
Why: Terms of service may allow data sharing.

### Why should BCIs let users confirm or veto actions?
- [x] To keep the user in control and responsible for what the device does
- [ ] To slow them down
- [ ] To save battery
- [ ] To improve EEG quality
Why: Autonomy and agency.

### Why can decoders be unfair?
- [x] Training data from limited groups can make them work worse for others
- [ ] They work equally for everyone
- [ ] Fairness doesn't apply to software
- [ ] They use no data
Why: Diverse testing is needed.

### What identity concern has been reported with DBS?
- [x] Some patients feel changed or show impulsivity
- [ ] Patients forget their names
- [ ] Patients lose hearing
- [ ] No concerns have been reported
Why: Rare, but important.

### Which is a likely future direction for neural interfaces?
- [x] Wireless implants with thousands of electrodes and adaptive AI decoders
- [ ] Abandoning all implants
- [ ] Only wired scalp EEG
- [ ] Removing sensory feedback
Why: Higher bandwidth and adaptivity.

### Who should be involved early in designing neural devices?
- [x] Patients and ethicists as well as engineers
- [ ] Only engineers
- [ ] Only marketing teams
- [ ] Nobody outside the company
Why: Their needs and concerns shape good design.
