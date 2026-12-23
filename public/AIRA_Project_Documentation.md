# Comprehensive Engineering Design & Academic Defense Blueprint: Privacy-Aware Contextual Physical AI Assistant (AIRA)

**Document Title:** AIRA — Intelligent Personal Environment Assistant (Privacy-Aware Contextual Physical AI Assistant for Personal Workspaces)
**Version:** 3.4.0 (Production Blueprint & Academic Defense Reference)
**Date:** September 2026
**Author/Team:** AIRA Multi-Disciplinary Engineering & Research Team

---

## Executive Verdict
This project is viable and academically defensible only if framed as an empirical investigation into non-visual, multimodal contextual awareness for human-agent interaction, rather than as a novel robotics platform or generic voice assistant. 

Its final form must be a stationary, desktop-anchored physical interface combining an ESP32-S3 sensor/actuator peripheral with a local host runtime (such as a Raspberry Pi 5 or local PC background agent). It must use deterministic state machines for sensor aggregation and device safety, coupled with a small language model (SLM) or constrained API-based model used exclusively for contextual reasoning and dialogue synthesis. 

The single fatal mistake to avoid is treating this as an "Arduino connected to an unconstrained LLM." If an ungrounded API directly issues raw commands to physical hardware or makes open-ended natural language calls, the system will be technically fragile, contextually erratic, latency-bound, and academically trivial. Restrict the system to strict deterministic boundaries, hardcoded local fallback logic, and a physical privacy cut-off.

---

## 1. Project Title & Overview
- **Full Project Name:** Privacy-Aware Contextual Physical AI Assistant for Personal Workspaces (AIRA)
- **Subtitle:** Low-Compute Ambient Sensor Fusion, Deterministic Edge Safety Arbitration, and Non-Invasive Workspace Telemetry
- **Product Definition:** A stationary, non-visual desktop Physical AI assistant that fuses ambient physical telemetry (acoustic, thermal, occupancy, lux) with non-invasive digital workspace telemetry (calendar, focus state, active application category) to deliver proactive, privacy-preserving physical and vocal interactions.
- **One-Sentence Description:** A context-aware physical desktop assistant that arbitrates personal workspace interventions via low-compute multimodal sensing and local deterministic logic, utilizing cloud or high-compute AI strictly for structured contextual reasoning without visual surveillance.
- **Main Problem Solved:** The cognitive fragmentation and privacy violations caused by software-bound desktop assistants (which demand visual attention and app switching) and smart speakers (which lack awareness of active digital workflows and broadcast sensitive audio/video to the cloud).
- **Target User:** Knowledge workers, software developers, academic researchers, and students operating within dedicated personal workspaces.
- **Environment:** Indoor desktop workstation (acoustically variable, dynamic screen illumination, varying occupancy profiles within an operational range of 0.3–1.5 meters).
- **Core Interaction Model:** Physical proxy feedback (servo-driven pan/tilt gaze, RGB mechanical state ring, high-contrast OLED micro-display) combined with push-to-talk or localized wake-word voice interaction.

---

## 2. Problem Statement & Research Gap
Modern digital assistants remain disconnected from the physical workstation, demanding that the user actively look away from their primary task to interact on glass screens. Conversely, physical and social robots commonly rely on visual surveillance cameras and continuous audio streaming, creating severe privacy risks in private office or home settings.

AIRA addresses this dilemma by proving that non-visual, ambient physical sensing (Time-of-Flight ranging, ambient lux, acoustic pressure envelope, and temperature) fused with non-invasive OS application category metadata can effectively gauge user interruptibility, cognitive workload, and task context—without a single camera or raw audio stream leaving the room.

---

## 3. What Is Actually Novel vs. Standard Engineering Integration
- **Standard Engineering Integration (Do NOT claim as novel):**
  - Connecting an ESP32 to I2C environmental sensors.
  - Exchanging JSON payloads over USB Serial CDC at 921,600 baud.
  - Querying Gemini or OpenAI API endpoints via structured tool declarations.
  - Actuating SG90 mini servos via PWM.
- **The Defensible Academic Novelty:**
  - A verifiable, **low-compute arbitration architecture** that unifies orthogonal context vectors (ambient non-visual physical telemetry and digital OS metadata) to dynamically compute an **Assistance Priority Score (APS)**.
  - A **Zero-Visual Privacy Framework** demonstrating that ambient physical presence, acoustic energy profiling, and active application metadata serve as an effective proxy for user availability without requiring continuous video capture.
  - An empirical evaluation of **interruption tolerance**: quantifying the reduction in user task resumption lag when alerted by a physically situated, ambient proxy versus on-screen notifications and audio-only speakers.

---

## 4. Hardware Architecture & Bill of Materials
AIRA uses a split-core design: an **ESP32-S3** microcontroller handles deterministic 10 Hz sensor polling, trajectory generation, and hardware interlocks; the **Local Host** (Desktop or RPi) runs the OS process categorization daemon and the Assistance Priority Score arbitration engine.

### Bill of Materials (BOM) Table
| System Item / Description | Purpose in Architecture | Qty | Cost (INR) | Cost (USD Equiv) |
|---|---|---|---|---|
| ESP32-S3-DevKitC-1-N16R8 | Primary Real-Time MCU | 1 | ₹950 | $11.40 |
| VL53L1X Time-of-Flight Sensor | Distance & Presence Array | 1 | ₹480 | $5.75 |
| BH1750 Ambient Light Module | Ergonomic Lux Matching | 1 | ₹180 | $2.15 |
| SHT40 I2C Precision Sensor | Temperature & Humidity Monitoring | 1 | ₹350 | $4.20 |
| MAX4466 Analog Mic Breakout | Ambient Decibel/RMS Sensing | 1 | ₹220 | $2.65 |
| TowerPro SG90 9g Mini Servos | 2-DoF Kinetic Mechanism | 2 | ₹260 | $3.10 |
| 0.96" SSD1306 I2C OLED | Glanceable Visual Micro-Display | 1 | ₹250 | $3.00 |
| WS2812B 8-Pixel NeoPixel Ring | Peripheral Status Display | 1 | ₹180 | $2.15 |
| DPST Miniature Toggle Switch | Hardware Mic Disconnect | 1 | ₹40 | $0.50 |
| 5V 3A External Power Supply | Actuator & System Power | 1 | ₹450 | $5.40 |
| Miscellaneous Hardware / Wire | Connectors, Prototyping Board | - | ₹300 | $3.60 |
| Custom 3D Printed Chassis | PLA Structure (University Lab) | 1 | ₹500 | $6.00 |
| **TOTAL PROCUREMENT COST** | **Complete Physical Setup** | | **₹4,160 INR** | **$49.90 USD** |

---

## 5. Software Architecture & Actuation Frame Specification
Communication between the ESP32-S3 and the Local Host operates over high-speed USB CDC serial at 921,600 baud with a 12-byte framed binary packet with CRC-16 integrity verification:

- **0x00 - 0x01:** Header Magic (0xAA55)
- **0x02:** Rolling Frame Sequence Counter (0x00 - 0xFF)
- **0x03:** Target Pan Angle (-75° to +75°)
- **0x04:** Target Tilt Angle (-30° to +45°)
- **0x05:** OLED Frame ID (Bitmap Identifier 0x00 - 0x08)
- **0x06 - 0x08:** RGB NeoPixel Color Values (0-255 each)
- **0x09:** LED Animation Mode (Static, Breathe, Pulse, Alert)
- **0x0A:** Audio Action (Earcon ID 0-2)
- **0x0B:** CRC-16 Checksum (CCITT-False)

---

## 6. Mathematical Context Model & Decision Arbitration Engine
Context at time t is formalized as a four-dimensional tensor:
C(t) = < U(t), D(t), E(t), T(t) >

Where:
- U(t) = [Occupancy, Interaction State, Physical Mute State]
- D(t) = [Foreground App Class, Idle Duration, Audio Out Active]
- E(t) = [Filtered ToF Distance (mm), Lux, Sound Pressure RMS (dBA), Temperature (°C)]
- T(t) = [Desk Session Duration (min), Calendar Delta (min), Normalized Time-of-Day]

The Decision Engine calculates the Assistance Priority Score (APS) at 2.0 Hz:
APS = w1 * Urgency + w2 * Relevance + w3 * Confidence - w4 * CognitiveLoad

**Arbitration Thresholds:**
- **APS >= 0.85 (Tier A Intervention):** Kinetic physical gaze to user, subtle LED alert, vocalized text-to-speech.
- **0.60 <= APS < 0.85 (Tier B Intervention):** Silent OLED micro-icon, soft amber breathing LED ring, zero vocal interruption.
- **APS < 0.60 (Tier C Suppression):** Complete silence; action logged to local SQLite audit log without disturbing user.

---

## 7. Privacy-by-Design Architecture & STRIDE Threat Model
1. **Physical Airgap:** A physical double-pole single-throw (DPST) switch physically breaks the 3.3V bias and analog audio signal line from the microphone. When switched off, physical sensing is physically impossible regardless of software state.
2. **Data Minimization:** Active window titles, document contents, URLs, and keystrokes are strictly discarded. Only the sanitized executable category (e.g. "DEVELOPMENT", "MEETING", "BROWSING") is passed into the context engine.
3. **No Continuous Cloud Streaming:** Audio is processed through local wake-word / push-to-talk, and environmental sensor numbers never leave the local machine.

---

## 8. State Machine Engine (FSM)
- **IDLE:** ToF distance > 1.2m for 15s. Servos unpowered (0 mA); display off; LED breathes teal.
- **ENGAGED:** Target detected in 0.3m - 1.0m zone. Servos smoothly center gaze on user; OLED eyes open; LED solid azure.
- **REASONING:** User query received or APS >= 0.70. Servos hold axis; LED amber chase; OLED scanning glyph.
- **PROACTIVE_ACT:** Action verified by deterministic gate. Smooth nodding motion, chime earcon, visual glance.
- **HARDWARE_MUTE:** Switch pin pulled to GND. Servos bow downward in sleeping posture; LED solid red; mic line physically disconnected.

---

## 9. Academic Experimental Design & Testable Hypotheses
- **H1:** The multimodal contextual arbitration model will reduce unwarranted interruptions by at least 40% compared to standard desktop notification popups.
- **H2:** The physical desktop agent will reduce user task resumption lag by at least 25% compared to audio-only smart speakers.
- **H3:** Users will report statistically significant higher trust (SASSI scale, p < 0.05) and lower workload (NASA-TLX) for the zero-camera physical assistant over camera-equipped alternatives.

**Methodology:** 30 human subjects in a 90-minute standardized programming and writing task under a within-subjects Latin Square design comparing (A) Standard screen popups, (B) Voice-only smart speaker, and (C) AIRA Physical Assistant.

---

## 10. Defense Preparation: Viva & Jury Attack Lines
1. *Why call this Physical AI instead of an IoT device?*
   Closed-loop embodiment: ambient physical telemetry informs digital priority arbitration, and digital workflow changes trigger situated physical actions that reshape the user's immediate physical environment.
2. *Why no camera?*
   To establish a zero-visual privacy guarantee for personal and remote-work workspaces while demonstrating that ToF, ambient acoustics, and OS categories provide sufficient availability context.
3. *How are LLM hallucinations prevented from damaging hardware?*
   The LLM has zero direct pin access. It outputs strictly typed JSON validated against a static schema, gated by deterministic safety limits and smooth cubic-bezier trajectory interpolators.

---

## 11. Complete "Build This" Engineering Checklist
- **BUY:** ESP32-S3 N16R8, VL53L1X ToF, BH1750, SHT40, MAX4466, SG90 Servos x2, SSD1306 OLED, WS2812B Ring, DPST Switch, 5V 3A PSU.
- **INSTALL:** PlatformIO, ESP-IDF / Arduino framework, Python psutil, pyserial, pydantic, Ollama or Google GenAI SDK.
- **BUILD:** 3D print 2-DoF neck gimbal, wire common electrical ground, wire DPST switch inline with microphone analog and power.
- **CODE:** ESP32 Core 0 I2C 10 Hz non-blocking loop, minimum-jerk trajectory generator, Python OS process classifier, APS arbitration engine, JSON schema validator.
- **TEST:** Physical mic line airgap test with oscilloscope, servo mechanical range limiting (15°-165°), WAN disconnection fallback test.
- **DEMONSTRATE:** 5-minute live viva demo: presence wake, deep-work alert suppression, urgent calendar interrupt, network pull resilience, and physical privacy toggle cut.
