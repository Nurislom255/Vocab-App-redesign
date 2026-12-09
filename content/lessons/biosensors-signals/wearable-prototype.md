---
title: Wearable sensor prototype
word: microcontroller
week: 14
topic: Wearable sensor prototype
tier: full
minutes: 7
---
## Core idea

The course ends by building a working sensor: a **microcontroller** reads a sensor, processes the data, and sends it wirelessly to a phone or computer. Every wearable, from a fitness band to a CGM, follows this pattern, and its design is a balance of signal quality, power, size and safety.

## The system

**Sensor** (PPG module, ECG front end such as AD8232, IMU, thermistor) → **signal conditioning** → **microcontroller** with ADC (Arduino Uno, ESP32, nRF52) → processing (filter, detect beats) → **wireless** (Bluetooth Low Energy, Wi-Fi) → app or Python script for display and storage.

## Data acquisition on a microcontroller

- The ADC has fixed bits and reference: Arduino Uno 10-bit, 5 V; ESP32 12-bit, ~3.3 V. Value → voltage: V = reading × V_ref / (2ᴺ − 1) (or / 2ᴺ, depending on convention).
- **Sample at a steady rate**: use a hardware timer interrupt, not `delay()` in a loop, whose timing drifts.
- Serial or BLE packets carry samples; **buffer** them in blocks to reduce overhead.
- Communication protocols to sensor chips: **I²C** (two wires, addresses) and **SPI** (faster, more wires).

```cpp
// read every 4 ms (250 Hz) with a timer, then:
int raw = analogRead(A0);          // 0..1023
float v = raw * 5.0 / 1023.0;
```

## Power

Battery life = capacity (mAh) ÷ average current (mA). Average current = Σ (current × fraction of time) over modes. Wearables spend most of the time **asleep** (µA), wake briefly to sample, and send radio packets in bursts (radio is often the biggest consumer). Duty cycling and processing on the device (send heart rate, not raw PPG) save energy.

## Wireless

**Bluetooth Low Energy**: low power, ~1 Mbit/s raw (much less in practice), short range; standard heart-rate profile. Raw data rate needed = channels × fₛ × bits; compare with the link's real throughput.

## Design and testing

- **Validate** against a reference device (e.g. compare your PPG heart rate with an ECG or a commercial monitor); report error (mean absolute error, Bland–Altman plot).
- **Safety**: battery-powered, isolated from mains when connected to a laptop (or use a USB isolator); no exposed current paths to skin.
- **Usability**: comfort, skin contact, motion artefact, water.
- **Data protection**: health data is sensitive personal data; encrypt and get consent.
- **Regulation**: a product making medical claims is a medical device (CE/FDA); a wellness gadget is not.

## Example

A PPG wristband: sensor draws 1 mA, MCU 5 mA awake for 10 % of the time and 10 µA asleep, BLE averages 0.5 mA. Average ≈ 1 + 0.5 + 0.1×5 + 0.9×0.01 ≈ 2.0 mA. A 150 mAh battery lasts ≈ 75 h, about 3 days.

## Recap

- Sensor → conditioning → MCU ADC → processing → BLE → app.
- Timer-driven sampling; V = reading × V_ref / full scale; I²C, SPI.
- Battery life = capacity ÷ average current; duty cycle and process on device.
- Validate against a reference; safety, privacy and regulation.

## Check yourself

### Why use a timer interrupt rather than delay() for sampling?
- [x] It gives a steady, accurate sampling rate
- [ ] It uses more power
- [ ] delay() is not allowed in Arduino
Why: Loop timing drifts with the code inside it.

### What usually limits a wearable's battery life most?
- [ ] The display colour
- [x] Radio transmission and time spent awake
- [ ] The size of the code
Why: Sleep in µA, radio bursts in mA.

## Final test

### A [[N]]-bit ADC with a [[V]] V reference returns [[r]]. What voltage is that (V = r × V_ref / (2ᴺ − 1))?
Given: N = one of 10, 12; V = one of 3.3, 5; f = one of 0.1, 0.25, 0.5, 0.75, 0.9; r = round(f*(2^N - 1), 0)
- [x] [[round(r*V/(2^N - 1), 3)]] V
- [ ] [[round(r*V/N, 2)]] V
- [ ] [[round(r/V, 2)]] V
- [ ] [[round(r*V/(2^N - 1)/2, 3)]] V
Why: $[[r]] \times [[V]] / [[2^N - 1]] \approx [[round(r*V/(2^N - 1), 3)]]$ V.

### A [[C]] mAh battery powers a device drawing [[I]] mA on average. How long does it last?
Given: C = one of 100, 150, 200, 300, 500, 1000; I = one of 0.5, 1, 2, 2.5, 5, 10
- [x] [[round(C/I, 1)]] h
- [ ] [[C*I]] h
- [ ] [[round(I/C, 4)]] h
- [ ] [[round(C/I/24, 2)]] h
Why: $[[C]]/[[I]] = [[round(C/I, 1)]]$ h (≈ [[round(C/I/24, 2)]] days).

### An MCU draws [[a]] mA awake for [[p]] % of the time and [[s]] µA asleep. What is its average current?
Given: a = one of 5, 10, 20, 40; p = one of 1, 2, 5, 10, 20; s = one of 5, 10, 50
- [x] [[round(a*p/100 + s/1000*(100 - p)/100, 4)]] mA
- [ ] [[round(a + s/1000, 3)]] mA
- [ ] [[round(a*p/100, 4)]] mA
- [ ] [[round((a + s/1000)/2, 3)]] mA
Why: $[[a]] \times [[p/100]] + [[s/1000]] \times [[(100 - p)/100]] \approx [[round(a*p/100 + s/1000*(100 - p)/100, 4)]]$ mA.

### A sensor sends [[c]] channels at [[fs]] Hz with [[b]]-bit samples over BLE with ~[[t]] kbit/s usable. What fraction of the link does it use?
Given: c = one of 2, 3, 6; fs = one of 50, 100, 250, 500; b = one of 12, 16, 24; t = one of 100, 200, 500
- [x] [[round(100*c*fs*b/(t*1000), 1)]] %
- [ ] [[round(100*c*fs/(t*1000), 2)]] %
- [ ] [[round(100*fs*b/(t*1000), 1)]] %

Why: $[[c]] \times [[fs]] \times [[b]] = [[c*fs*b]]$ bit/s out of [[t*1000]].

### A prototype's heart rate is compared with a reference: errors [[a]], [[b]], [[c]], [[d]] bpm. What is the mean absolute error?
Given: a = -5..5; b = -5..5; c = -5..5; d = -5..5
Require: a != 0 or b != 0 or c != 0 or d != 0
- [x] [[(abs(a) + abs(b) + abs(c) + abs(d))/4]] bpm
- [ ] [[(a + b + c + d)/4]] bpm
- [ ] [[abs(a) + abs(b) + abs(c) + abs(d)]] bpm
- [ ] [[max(abs(a), abs(b), abs(c), abs(d))]] bpm
Why: Average of |errors|: ([[abs(a)]] + [[abs(b)]] + [[abs(c)]] + [[abs(d)]]) / 4.

### What does a microcontroller do in a wearable?
- [x] Reads the sensor via its ADC, processes data and manages communication
- [ ] Only stores the battery
- [ ] Acts as the sensor itself
- [ ] Displays images only
Why: The brain of the device.

### What is I²C?
- [x] A two-wire bus for talking to sensor chips by address
- [ ] A wireless protocol
- [ ] A filter type
- [ ] A battery chemistry
Why: SPI is the faster four-wire alternative.

### Why process data on the device instead of sending raw signals?
- [x] Sending less data saves radio energy
- [ ] Phones can't process data
- [ ] Raw data is illegal
- [ ] It improves the sensor's accuracy
Why: Send heart rate, not every PPG sample.

### What is duty cycling?
- [x] Keeping a device asleep most of the time and waking it briefly to work
- [ ] Charging and discharging
- [ ] Filtering in cycles
- [ ] Running at full power always
Why: Cuts average current.

### Why validate against a reference device?
- [x] To measure how accurate the prototype really is
- [ ] To copy its design
- [ ] Because regulations forbid testing
- [ ] To charge it
Why: Report error, e.g. with a Bland–Altman plot.

### Why is a USB isolator useful when a body-worn prototype is connected to a laptop?
- [x] It breaks the path to mains if the laptop charger is faulty
- [ ] It speeds up data transfer
- [ ] It filters EEG
- [ ] It charges the battery faster
Why: Patient safety.

### When is a wearable regulated as a medical device?
- [x] When it makes medical claims, such as diagnosing or monitoring a disease
- [ ] Always
- [ ] Never
- [ ] Only if it is blue
Why: Wellness claims are not regulated the same way.

### What wireless technology do most wearables use?
- [x] Bluetooth Low Energy
- [ ] 5G only
- [ ] Infrared
- [ ] AM radio
Why: Low power, short range.

### Why is health data special?
- [x] It is sensitive personal data needing consent and protection
- [ ] It is public
- [ ] It is always anonymous
- [ ] It doesn't need storage
Why: Encrypt and get consent.

### What does a Bland–Altman plot show?
- [x] Agreement between two measurement methods: difference vs mean
- [ ] Battery life
- [ ] A frequency spectrum
- [ ] A circuit diagram
Why: Reveals bias and limits of agreement.
