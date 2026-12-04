---
title: Privacy and data protection
word: privacy
week: 11
topic: Privacy and data protection
tier: full
minutes: 5
---
## Core idea

Apps, websites and sensors collect huge amounts of **personal data**: anything that identifies a person, directly (name, ID number, face) or indirectly (location history, device ID). **Privacy** is people's control over that data, and **data protection laws** set the rules for collecting and using it.

## How data is collected

Forms and accounts, **cookies** and trackers that follow you across sites, location and sensor data from phones, and **metadata** (who you called, when, from where), which can reveal as much as the content. Combining datasets can **re-identify** "anonymous" people: birth date, sex and postcode alone identify most people uniquely.

## Consent and surveillance

Valid **consent** must be freely given, specific, informed and unambiguous: not a pre-ticked box or a 40-page policy. **Surveillance** by states or companies can chill free speech even when nobody is "doing anything wrong".

## The GDPR (European Union, 2018)

It applies to anyone processing EU residents' data, wherever the company is. Key principles:

- **lawfulness, fairness and transparency**;
- **purpose limitation**: use data only for the stated purpose;
- **data minimisation**: collect only what's needed;
- **accuracy**; **storage limitation**: don't keep it longer than needed;
- **integrity and confidentiality**: keep it secure; **accountability**.

People have rights of **access**, **rectification** (correction), **erasure** ("right to be forgotten"), **portability** and to **object**. A breach must be reported to the authority within **72 hours**. Fines reach **€20 million or 4 % of global annual turnover**, whichever is higher.

## Uzbekistan

The Law **"On Personal Data"** (2019) also requires the subject's consent and secure processing. Since 2021, personal data of Uzbek citizens collected with information technology must be stored on servers **physically located in Uzbekistan** (data localisation).

## Protecting data as an engineer

Collect less, **anonymise** or **pseudonymise** (replace names with codes), encrypt, limit who can access, delete on schedule: **privacy by design**.

## Worked example

A fitness app asks for contacts, microphone and location to count steps. Only motion data is needed: asking for the rest breaks data minimisation, and selling the location history to advertisers would also break purpose limitation.

## Recap

- Personal data identifies a person, directly or indirectly.
- Consent: free, specific, informed, unambiguous.
- GDPR principles; rights; 72-hour breach notice; up to €20M / 4 %.
- Uzbekistan: consent plus local storage of citizens' data.

## Check yourself

### Is a phone's location history personal data?
- [x] Yes, it can identify a person
- [ ] No, it has no name in it
- [ ] Only if it's shared
Why: Indirect identifiers count.

### Within how many hours must a GDPR breach be reported?
- [ ] 24
- [x] 72
- [ ] 168
Why: To the supervisory authority, without undue delay.

### What is pseudonymisation?
- [x] Replacing names and IDs with codes
- [ ] Deleting all data
- [ ] Encrypting the whole disk
Why: It reduces risk, though re-identification is still possible.

## Final test

### A company with global annual turnover of €[[T]] billion seriously breaches the GDPR. What is the maximum fine?
Given: T = one of 0.1, 0.25, 0.3, 1, 2, 5, 10
- [x] €[[max(20, 40*T)]] million
- [ ] €[[400*T]] million
- [ ] €[[20 + 40*T]] million
- [ ] €[[4*T]] million
Why: The higher of €20M and 4 % × €[[T]] billion = €[[40*T]] million.

### A data breach is discovered on [[pick(d, "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday")]] at [[h]]:00. Under the GDPR, what is the latest time to notify the authority?
Given: d = 0..6; h = 8..18
- [x] [[pick((d + 3) % 7, "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday")]] at [[h]]:00
- [ ] [[pick((d + 1) % 7, "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday")]] at [[h]]:00
- [ ] [[pick((d + 2) % 7, "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday")]] at [[h]]:00
- [ ] The following [[pick(d, "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday")]] at [[h]]:00
Why: 72 hours = 3 days after discovery.

### Which GDPR principle is broken: [[pick(t, "a torch app asks for your contacts list", "delivery addresses are reused to send political ads", "a company keeps rejected applicants' CVs forever", "a customer database is left online with no password", "a bank never fixes a customer's wrong address")]]?
Given: t = 0..4
- [x] [[pick(t, "Data minimisation", "Purpose limitation", "Storage limitation", "Integrity and confidentiality", "Accuracy")]]
- [ ] [[pick(t, "Purpose limitation", "Storage limitation", "Integrity and confidentiality", "Accuracy", "Data minimisation")]]
- [ ] [[pick(t, "Storage limitation", "Integrity and confidentiality", "Accuracy", "Data minimisation", "Purpose limitation")]]
- [ ] [[pick(t, "Integrity and confidentiality", "Accuracy", "Data minimisation", "Purpose limitation", "Storage limitation")]]
Why: Each case matches one principle most directly.

### You want [[pick(t, "a copy of all the data a company holds about you", "your account and data deleted", "to move your playlists to a rival service", "your misspelt name corrected")]]. Which GDPR right applies?
Given: t = 0..3
- [x] [[pick(t, "Right of access", "Right to erasure", "Right to data portability", "Right to rectification")]]
- [ ] [[pick(t, "Right to erasure", "Right to data portability", "Right to rectification", "Right of access")]]
- [ ] [[pick(t, "Right to data portability", "Right to rectification", "Right of access", "Right to erasure")]]
- [ ] [[pick(t, "Right to rectification", "Right of access", "Right to erasure", "Right to data portability")]]
Why: Access, erasure, portability and rectification are separate rights.

### A dataset keeps birth year ([[Y]] possible values), sex (2) and district ([[D]] possible values). How many different combinations can these three fields take?
Given: Y = 50..80 step 10; D = 10..20
- [x] [[2*Y*D]]
- [ ] [[Y + D + 2]]
- [ ] [[Y*D]]
- [ ] [[2*(Y + D)]]
Why: $[[Y]] \times 2 \times [[D]] = [[2*Y*D]]$. When groups are this small, many people are unique, so "anonymous" rows can be re-identified.

### What makes consent valid under the GDPR?
- [x] It is freely given, specific, informed and unambiguous
- [ ] A pre-ticked box
- [ ] Using the app at all
- [ ] A long policy nobody reads
Why: Silence or inactivity is not consent.

### What is metadata?
- [ ] The content of a message
- [x] Data about data: who, when, where, how long
- [ ] Encrypted data
- [ ] Deleted data
Why: It can reveal habits and relationships.

### Does the GDPR apply to a company outside the EU?
- [x] Yes, if it processes EU residents' data
- [ ] No, never
- [ ] Only to banks
- [ ] Only if it has an EU office
Why: It follows the people, not the company's location.

### What does Uzbekistan's data localisation rule require?
- [ ] Data must be deleted after a year
- [x] Citizens' personal data must be stored on servers physically in Uzbekistan
- [ ] Data must be in Uzbek
- [ ] No data may be collected
Why: Added to the personal data law in 2021.

### What is privacy by design?
- [ ] Adding privacy settings after launch
- [x] Building data protection into a system from the start
- [ ] A privacy policy template
- [ ] Encrypting only passwords
Why: Collect less, protect what you keep.

### Why can surveillance harm people who have done nothing wrong?
- [x] Being watched makes people avoid lawful speech and activity
- [ ] It slows their internet
- [ ] It costs them money
- [ ] It can't
Why: The "chilling effect".

### What is the right to erasure also called?
- [ ] The right to silence
- [x] The right to be forgotten
- [ ] The right to portability
- [ ] The right to object
Why: People can ask for their data to be deleted in many cases.

### Why is "anonymised" data sometimes not anonymous?
- [ ] It is always anonymous
- [x] Combining it with other datasets can re-identify people
- [ ] It still contains names
- [ ] It is encrypted
Why: A few fields like birth date, sex and postcode are often unique.

### What does storage limitation mean?
- [ ] Use small hard disks
- [x] Keep personal data no longer than needed for its purpose
- [ ] Store data in one country
- [ ] Limit how many users can log in
Why: Old data is a liability.

### What do cookies and trackers allow?
- [ ] Faster downloads only
- [x] Following a user's activity across visits and websites
- [ ] Encrypting passwords
- [ ] Blocking malware
Why: That is why many need consent.
