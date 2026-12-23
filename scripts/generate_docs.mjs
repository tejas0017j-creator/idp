import fs from 'fs';
import path from 'path';
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  AlignmentType,
  ShadingType
} from 'docx';

const outputDir = path.resolve('public');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

console.log('Generating AIRA Project Documentation Files...');

// 1. Generate the Markdown file
const markdownContent = `# Comprehensive Engineering Design & Academic Defense Blueprint: Privacy-Aware Contextual Physical AI Assistant (AIRA)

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
`;

fs.writeFileSync(path.join(outputDir, 'AIRA_Project_Documentation.md'), markdownContent, 'utf8');
console.log('✓ Created AIRA_Project_Documentation.md');

// 2. Generate the Rich MSO Word HTML .doc file (Full formatting, borders, colored tables, callouts)
const htmlDocContent = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head>
<meta charset='utf-8'>
<title>AIRA — Comprehensive Project Documentation & Technical Blueprint</title>
<!--[if gte mso 9]>
<xml>
<w:WordDocument>
<w:View>Print</w:View>
<w:Zoom>100</w:Zoom>
<w:DoNotOptimizeForBrowser/>
</w:WordDocument>
</xml>
<![endif]-->
<style>
body {
  font-family: 'Calibri', 'Segoe UI', Arial, sans-serif;
  font-size: 11pt;
  line-height: 1.5;
  color: #1a1a1a;
  margin: 1.0in;
}
h1 {
  font-size: 22pt;
  color: #0f3d3e;
  border-bottom: 2pt solid #0f3d3e;
  padding-bottom: 6pt;
  margin-top: 18pt;
  margin-bottom: 12pt;
  font-weight: 700;
}
h2 {
  font-size: 15pt;
  color: #164e63;
  border-bottom: 1pt solid #cbd5e1;
  padding-bottom: 4pt;
  margin-top: 16pt;
  margin-bottom: 8pt;
  font-weight: 600;
}
h3 {
  font-size: 12.5pt;
  color: #0369a1;
  margin-top: 12pt;
  margin-bottom: 6pt;
  font-weight: 600;
}
p {
  margin-top: 0;
  margin-bottom: 8pt;
  text-align: justify;
}
.lead {
  font-size: 12pt;
  color: #334155;
  font-style: italic;
  margin-bottom: 14pt;
}
.callout {
  background-color: #f0fdf4;
  border-left: 4pt solid #16a34a;
  padding: 10pt 14pt;
  margin: 12pt 0;
  font-size: 10.5pt;
}
.warning-box {
  background-color: #fffbeb;
  border-left: 4pt solid #f59e0b;
  padding: 10pt 14pt;
  margin: 12pt 0;
  font-size: 10.5pt;
}
table {
  border-collapse: collapse;
  width: 100%;
  margin: 12pt 0;
  font-size: 10pt;
}
table, th, td {
  border: 1pt solid #94a3b8;
}
th {
  background-color: #0f3d3e;
  color: #ffffff;
  padding: 6pt 8pt;
  text-align: left;
  font-weight: 600;
}
td {
  padding: 5pt 8pt;
  vertical-align: top;
}
tr:nth-child(even) {
  background-color: #f8fafc;
}
code {
  font-family: 'Consolas', 'Courier New', monospace;
  background-color: #f1f5f9;
  padding: 2pt 4pt;
  font-size: 9.5pt;
  color: #0f172a;
}
pre {
  background-color: #0f172a;
  color: #e2e8f0;
  padding: 10pt;
  border-radius: 4pt;
  font-family: 'Consolas', monospace;
  font-size: 9pt;
  overflow: auto;
}
.badge {
  display: inline-block;
  padding: 2pt 6pt;
  font-size: 8.5pt;
  font-weight: bold;
  border-radius: 3pt;
  background-color: #e2e8f0;
  color: #334155;
}
.badge-tier1 { background-color: #dcfce7; color: #166534; }
.badge-tier2 { background-color: #e0f2fe; color: #075985; }
.badge-tier3 { background-color: #fef3c7; color: #92400e; }
.badge-tier4 { background-color: #fee2e2; color: #991b1b; }
.footer {
  margin-top: 30pt;
  border-top: 1pt solid #cbd5e1;
  padding-top: 8pt;
  font-size: 9pt;
  color: #64748b;
  text-align: center;
}
</style>
</head>
<body>

<h1>AIRA: Privacy-Aware Contextual Physical AI Assistant</h1>
<p class="lead">Comprehensive Engineering Design, Architectural Blueprint, and Academic Defense Reference for Personal Workspaces</p>
<p><strong>Document Version:</strong> 3.4.0 (Production Reference) &bull; <strong>Date:</strong> September 2026 &bull; <strong>System Target:</strong> Stationary Desktop Physical AI Interface</p>

<div class="callout">
<strong>Executive Summary:</strong> AIRA represents an empirical investigation into non-visual, multimodal contextual awareness for personal workspaces. Fusing low-compute environmental telemetry (Time-of-Flight, lux, sound pressure envelope, and temperature) with non-invasive OS desktop focus state, AIRA mathematically arbitrates an Assistance Priority Score (APS) to proactively intervene only when interruptibility allows—entirely eliminating cameras and continuous audio streaming.
</div>

<h2>1. System Architecture & Split-Core Topology</h2>
<p>The system establishes a clean partition between deterministic hardware management and cognitive contextual arbitration:</p>
<ul>
  <li><strong>ESP32-S3 Microcontroller (Real-Time Physical Core):</strong> Samples I2C environmental sensors at 10 Hz, executes analog audio RMS decibel conversion, enforces smooth cubic-bezier servo trajectory interpolation, and oversees the physical double-pole single-throw (DPST) hardware microphone isolation switch.</li>
  <li><strong>Local Host Daemon (Desktop / RPi5 Cognitive Core):</strong> Inspects local desktop foreground process executable categories without reading window titles or keystrokes, calculates the Assistance Priority Score (APS), evaluates the deterministic Finite-State Machine, and gates structured JSON queries to the language model.</li>
</ul>

<h2>2. Hardware Bill of Materials (BOM)</h2>
<table>
  <thead>
    <tr>
      <th>Component</th>
      <th>Functional Purpose</th>
      <th>Qty</th>
      <th>Cost (INR)</th>
      <th>Cost (USD)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>ESP32-S3-DevKitC-1 (N16R8)</td>
      <td>Dual-Core Tensilica Xtensa @ 240MHz, USB-CDC Native</td>
      <td>1</td>
      <td>₹950</td>
      <td>$11.40</td>
    </tr>
    <tr>
      <td>VL53L1X Time-of-Flight Sensor</td>
      <td>Millimeter Ranging & Absolute Occupancy Detection</td>
      <td>1</td>
      <td>₹480</td>
      <td>$5.75</td>
    </tr>
    <tr>
      <td>BH1750 Ambient Lux Sensor</td>
      <td>Human CIE Photopic Eye Curve Light Ergonomics</td>
      <td>1</td>
      <td>₹180</td>
      <td>$2.15</td>
    </tr>
    <tr>
      <td>Sensirion SHT40 Sensor</td>
      <td>Precision Temperature (&plusmn;0.1°C) and Humidity (&plusmn;1.5%)</td>
      <td>1</td>
      <td>₹350</td>
      <td>$4.20</td>
    </tr>
    <tr>
      <td>MAX4466 Analog Mic Breakout</td>
      <td>Sound Pressure Level (SPL) Decibel RMS Estimation</td>
      <td>1</td>
      <td>₹220</td>
      <td>$2.65</td>
    </tr>
    <tr>
      <td>TowerPro SG90 Mini Servos</td>
      <td>2-DoF Neck Gimbal (Pan -75°..+75°, Tilt -30°..+45°)</td>
      <td>2</td>
      <td>₹260</td>
      <td>$3.10</td>
    </tr>
    <tr>
      <td>0.96" SSD1306 I2C OLED</td>
      <td>Glanceable Micro-Display for Expressive Eyes & Icons</td>
      <td>1</td>
      <td>₹250</td>
      <td>$3.00</td>
    </tr>
    <tr>
      <td>WS2812B 8-Pixel RGB Ring</td>
      <td>Peripheral Notification State & Audio Activity Feedback</td>
      <td>1</td>
      <td>₹180</td>
      <td>$2.15</td>
    </tr>
    <tr>
      <td>DPST Toggle Switch</td>
      <td>Physical Airgap Disconnect for Microphone Power & Output</td>
      <td>1</td>
      <td>₹40</td>
      <td>$0.50</td>
    </tr>
    <tr>
      <td>5V 3A Regulated PSU & Chassis</td>
      <td>Clean Actuator Power Rail & University 3D Print Base</td>
      <td>1</td>
      <td>₹950</td>
      <td>$11.40</td>
    </tr>
    <tr style="font-weight:bold; background-color:#e2e8f0;">
      <td colspan="3">Total Hardware Investment</td>
      <td>₹4,160 INR</td>
      <td>$49.90 USD</td>
    </tr>
  </tbody>
</table>

<h2>3. Mathematical Context Model & Decision Arbitration Engine</h2>
<p>Context is modeled as a normalized 4-dimensional vector evaluated at 2.0 Hz:</p>
<pre>Context(t) = &lang; UserState, DeviceState, EnvironmentalState, TemporalState &rang;</pre>
<p>The Assistance Priority Score (APS) dynamically determines whether the agent is permitted to intervene:</p>
<pre>APS = 0.35 &times; Urgency + 0.25 &times; Relevance + 0.15 &times; Confidence - 0.25 &times; CognitiveLoad</pre>

<h3>Intervention Tiers:</h3>
<ul>
  <li><strong>Tier A (APS &ge; 0.85):</strong> Audible vocal synthesis, physical head movement toward user, LED amber pulse. Triggered only when urgency outweighs deep cognitive focus (e.g. meeting in 2 minutes).</li>
  <li><strong>Tier B (0.60 &le; APS &lt; 0.85):</strong> Silent visual notification via OLED micro-icon and subtle teal breathing LED ring. Zero vocal sound; head remains unactuated.</li>
  <li><strong>Tier C (APS &lt; 0.60):</strong> Complete suppression. Telemetry is logged to local SQLite audit log; user task focus is protected from disruption.</li>
</ul>

<div class="warning-box">
<strong>Deterministic Safety Constraint:</strong> The cognitive language model has zero direct control over hardware pins or PWM duty cycles. It produces structured JSON payloads validated against a static JSON schema. If validation fails or APS is insufficient, the payload is discarded without physical side effects.
</div>

<h2>4. Privacy-by-Design Architecture & Threat Mitigation</h2>
<ol>
  <li><strong>Zero-Camera Guarantee:</strong> No visual imaging sensors exist on the hardware. All spatial presence relies on Time-of-Flight photon ranging.</li>
  <li><strong>Hardware-Switched Audio Airgap:</strong> A physical DPST switch physically disconnects the microphone's analog output and power rail. A dedicated GPIO detects this state to park the servos in a downward "sleep" posture.</li>
  <li><strong>Local Metadata Minimization:</strong> The desktop background agent collects only high-level process classifications (e.g., "DEVELOPMENT", "COMMUNICATION", "IDLE") and discards document titles, URLs, and keystrokes.</li>
</ol>

<h2>5. Academic Evaluation & Experimental Design</h2>
<p>The experimental research evaluates whether physical contextual assistance reduces disruption in personal workspaces:</p>
<ul>
  <li><strong>Research Question 1:</strong> Does multimodal physical/digital contextual arbitration reduce unwarranted workspace interruptions compared to static desktop popups?</li>
  <li><strong>Research Question 2:</strong> Can non-visual presence sensing achieve user availability inference comparable to camera-based equivalents?</li>
  <li><strong>Evaluation Metrics:</strong> Task Resumption Lag (seconds), Notification Acknowledgment Rate, NASA-TLX Cognitive Workload Survey, and SASSI System Trust Metric across 30 participants under a balanced Latin Square protocol.</li>
</ul>

<div class="footer">
AIRA Project Blueprint &bull; Designed for Academic Rigor, Hardware Reliability, and Privacy Verification &bull; Ready for Export to Word / PDF
</div>

</body>
</html>`;

fs.writeFileSync(path.join(outputDir, 'AIRA_Project_Documentation_and_Technical_Blueprint.doc'), htmlDocContent, 'utf8');
console.log('✓ Created AIRA_Project_Documentation_and_Technical_Blueprint.doc');

// 3. Generate the Real Microsoft Word .docx File using 'docx' library
async function generateDocx() {
  const tableBorder = {
    top: { style: BorderStyle.SINGLE, size: 1, color: "94A3B8" },
    bottom: { style: BorderStyle.SINGLE, size: 1, color: "94A3B8" },
    left: { style: BorderStyle.SINGLE, size: 1, color: "94A3B8" },
    right: { style: BorderStyle.SINGLE, size: 1, color: "94A3B8" },
  };

  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        new Paragraph({
          text: "AIRA: Privacy-Aware Contextual Physical AI Assistant",
          heading: HeadingLevel.TITLE,
          alignment: AlignmentType.CENTER,
          spacing: { after: 120 }
        }),
        new Paragraph({
          text: "Comprehensive Engineering Design, Architectural Blueprint, and Academic Defense Reference for Personal Workspaces",
          alignment: AlignmentType.CENTER,
          spacing: { after: 240 }
        }),
        new Paragraph({
          children: [
            new TextRun({ text: "Document Version: ", bold: true }),
            new TextRun("3.4.0 (Production Reference) | "),
            new TextRun({ text: "System Target: ", bold: true }),
            new TextRun("Desktop Stationary Physical Interface | "),
            new TextRun({ text: "Status: ", bold: true }),
            new TextRun("Verified Blueprint")
          ],
          alignment: AlignmentType.CENTER,
          spacing: { after: 360 }
        }),

        new Paragraph({
          text: "Executive Verdict",
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 240, after: 120 }
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: "This project is viable and academically defensible only if framed as an empirical investigation into non-visual, multimodal contextual awareness for human-agent interaction, rather than as a novel robotics platform or generic voice assistant. Its final form must be a stationary, desktop-anchored physical interface combining an ESP32-S3 sensor/actuator peripheral with a local host runtime (such as a Raspberry Pi 5 or local PC background agent). It must use deterministic state machines for sensor aggregation and device safety, coupled with a small language model (SLM) or constrained API-based model used exclusively for contextual reasoning and dialogue synthesis.",
              italics: true
            })
          ],
          spacing: { after: 200 }
        }),

        new Paragraph({
          text: "1. Project Overview & Problem Definition",
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 240, after: 120 }
        }),
        new Paragraph({
          text: "Modern desktop software assistants require constant visual attention and app switching, causing severe cognitive fragmentation. Commercial smart speakers lack awareness of active digital workflows and broadcast audio to cloud servers. AIRA solves this by combining physical presence sensing (ToF), ambient lighting (Lux), acoustic sound pressure levels, and non-invasive desktop application state to arbitrate timely, low-friction interventions through physical gaze, an OLED micro-display, and local priority gating.",
          spacing: { after: 180 }
        }),

        new Paragraph({
          text: "2. Complete Bill of Materials (BOM)",
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 240, after: 120 }
        }),

        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  children: [new Paragraph({ children: [new TextRun({ text: "Component", bold: true, color: "FFFFFF" })] })],
                  shading: { fill: "0F3D3E", type: ShadingType.CLEAR },
                  borders: tableBorder,
                }),
                new TableCell({
                  children: [new Paragraph({ children: [new TextRun({ text: "Purpose in Architecture", bold: true, color: "FFFFFF" })] })],
                  shading: { fill: "0F3D3E", type: ShadingType.CLEAR },
                  borders: tableBorder,
                }),
                new TableCell({
                  children: [new Paragraph({ children: [new TextRun({ text: "Qty", bold: true, color: "FFFFFF" })] })],
                  shading: { fill: "0F3D3E", type: ShadingType.CLEAR },
                  borders: tableBorder,
                }),
                new TableCell({
                  children: [new Paragraph({ children: [new TextRun({ text: "Cost (INR)", bold: true, color: "FFFFFF" })] })],
                  shading: { fill: "0F3D3E", type: ShadingType.CLEAR },
                  borders: tableBorder,
                }),
                new TableCell({
                  children: [new Paragraph({ children: [new TextRun({ text: "Cost (USD)", bold: true, color: "FFFFFF" })] })],
                  shading: { fill: "0F3D3E", type: ShadingType.CLEAR },
                  borders: tableBorder,
                }),
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph("ESP32-S3-DevKitC-1")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("Real-Time Microcontroller, Dual Core 240MHz")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("1")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("₹950")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("$11.40")], borders: tableBorder }),
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph("VL53L1X Time-of-Flight")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("Millimeter Ranging & Presence Ranging")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("1")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("₹480")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("$5.75")], borders: tableBorder }),
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph("BH1750 Ambient Light")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("Visual Ergonomics & Photopic Lux Level")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("1")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("₹180")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("$2.15")], borders: tableBorder }),
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph("Sensirion SHT40")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("Precision Temp and Relative Humidity")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("1")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("₹350")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("$4.20")], borders: tableBorder }),
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph("MAX4466 Analog Mic")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("Acoustic Sound Pressure Decibel RMS")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("1")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("₹220")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("$2.65")], borders: tableBorder }),
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph("TowerPro SG90 Servos x2")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("2-DoF Neck Gaze (Pan/Tilt Gimbal)")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("2")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("₹260")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("$3.10")], borders: tableBorder }),
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph("SSD1306 0.96\" OLED")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("Micro-Display for Gaze Eyes & Glyphs")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("1")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("₹250")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("$3.00")], borders: tableBorder }),
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph("WS2812B NeoPixel Ring")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("8-Pixel Peripheral Status Feedback")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("1")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("₹180")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("$2.15")], borders: tableBorder }),
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph("DPST Toggle Switch")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("Physical Airgap Hardware Mic Disconnect")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("1")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("₹40")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("$0.50")], borders: tableBorder }),
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph("Power & 3D Printed Chassis")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("Regulated 5V PSU & PLA Mechanical Base")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("1")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("₹1,250")], borders: tableBorder }),
                new TableCell({ children: [new Paragraph("$15.00")], borders: tableBorder }),
              ]
            }),
            new TableRow({
              children: [
                new TableCell({
                  children: [new Paragraph({ children: [new TextRun({ text: "TOTAL BUDGET", bold: true })] })],
                  shading: { fill: "E2E8F0", type: ShadingType.CLEAR },
                  borders: tableBorder,
                }),
                new TableCell({
                  children: [new Paragraph({ children: [new TextRun({ text: "Complete Physical Prototype Setup", bold: true })] })],
                  shading: { fill: "E2E8F0", type: ShadingType.CLEAR },
                  borders: tableBorder,
                }),
                new TableCell({ children: [new Paragraph("-")], shading: { fill: "E2E8F0", type: ShadingType.CLEAR }, borders: tableBorder }),
                new TableCell({
                  children: [new Paragraph({ children: [new TextRun({ text: "₹4,160 INR", bold: true })] })],
                  shading: { fill: "E2E8F0", type: ShadingType.CLEAR },
                  borders: tableBorder,
                }),
                new TableCell({
                  children: [new Paragraph({ children: [new TextRun({ text: "$49.90 USD", bold: true })] })],
                  shading: { fill: "E2E8F0", type: ShadingType.CLEAR },
                  borders: tableBorder,
                }),
              ]
            }),
          ]
        }),

        new Paragraph({
          text: "3. Mathematical Context Model & Decision Arbitration",
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 240, after: 120 }
        }),
        new Paragraph({
          text: "At 2.0 Hz, the Decision Engine calculates the Assistance Priority Score (APS):",
          spacing: { after: 100 }
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: "APS = 0.35 * Urgency + 0.25 * Relevance + 0.15 * Confidence - 0.25 * CognitiveLoad",
              bold: true
            })
          ],
          spacing: { after: 120 }
        }),
        new Paragraph({
          text: "Tier A Intervention (APS >= 0.85): Physical servo gaze to user, amber LED ring, natural language speech response. Used for critical deadlines or meeting notices.",
          bullet: { level: 0 },
          spacing: { after: 60 }
        }),
        new Paragraph({
          text: "Tier B Intervention (0.60 <= APS < 0.85): Quiet OLED visual icon update, gentle teal breathing LED. Zero voice interruption, protecting focused deep work.",
          bullet: { level: 0 },
          spacing: { after: 60 }
        }),
        new Paragraph({
          text: "Tier C Intervention (APS < 0.60): Full suppression. Telemetry is appended to local rolling log; user is never disturbed.",
          bullet: { level: 0 },
          spacing: { after: 180 }
        }),

        new Paragraph({
          text: "4. Academic Novelty & Defense Strategy",
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 240, after: 120 }
        }),
        new Paragraph({
          text: "When defending this work in an academic viva, emphasize that the novelty lies in the non-visual context-arbitration framework and its measurable reduction in user task resumption lag—not in the mere act of connecting an ESP32 to an LLM. The research tests hypotheses H1 (40% fewer unwarranted interruptions), H2 (25% faster task resumption lag), and H3 (statistically significant higher SASSI trust without cameras) via a 30-subject Latin Square laboratory study.",
          spacing: { after: 180 }
        }),

        new Paragraph({
          text: "5. Practical Engineering Checklist",
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 240, after: 120 }
        }),
        new Paragraph({ text: "• BUY: ESP32-S3 DevKit, VL53L1X, BH1750, SHT40, MAX4466, SG90 x2, SSD1306 OLED, WS2812B, DPST Switch, 5V PSU.", bullet: { level: 0 } }),
        new Paragraph({ text: "• BUILD: 3D print 2-DoF neck gimbal, wire common ground, solder DPST inline with mic analog power and signal.", bullet: { level: 0 } }),
        new Paragraph({ text: "• CODE: FreeRTOS 10Hz I2C polling task on ESP32 Core 0, USB-CDC 921600 baud serial protocol, Python OS process classifier, APS engine, JSON schema validator.", bullet: { level: 0 } }),
        new Paragraph({ text: "• TEST: Oscilloscope verification of physical mic cut-off, servo mechanical software limits (15°-165°), offline network degradation fallback.", bullet: { level: 0 } }),
        new Paragraph({ text: "• DEMONSTRATE: 5-minute defense flow: Presence wake, Deep-work suppression, Urgent calendar alert, Offline fallback, Physical privacy switch demonstration.", bullet: { level: 0 } }),
      ]
    }]
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(path.join(outputDir, 'AIRA_Project_Documentation_and_Technical_Blueprint.docx'), buffer);
  console.log('✓ Created AIRA_Project_Documentation_and_Technical_Blueprint.docx');
}

generateDocx().then(() => {
  console.log('All documentation files generated successfully!');
}).catch((err) => {
  console.error('Error generating docx:', err);
});
