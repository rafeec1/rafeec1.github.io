// EDIT HERE. All paths are relative to docs/index.html.
// Pick the flagship using its id. Put your own photos and PDFs in docs/assets/.
const profile = {
  flagship: "headset-power",
  about: "I study electrical engineering at the University of Calgary. My projects span embedded firmware, digital logic, and software for everyday planning.",
  github: "",   // EDIT: full profile URL
  linkedin: "", // EDIT: full profile URL
  resume: ""    // EDIT: e.g. "assets/rafee-resume.pdf"
};

// Copy an entry to add a project. Give each entry a unique lowercase id.
// For evidence, fill image, alt, and caption together. An empty image shows a labelled slot.
// Results should describe your own test conditions and observations.
const projects = [
  {
    id: "headset-power", code: "PWR-01", title: "AR headset power system",
    field: "Power electronics", status: "Design in progress",
    summary: "Planning how an AR headset can read its battery state and flag a power fault through an STM32.",
    cover: "assets/power.svg", coverAlt: "Concept drawing of a two-cell pack and battery monitor board",
    coverCaption: "Two-cell pack and monitor board · concept drawing",
    specs: [["Pack", "2S Li-ion"], ["Monitor", "BQ40Z50"], ["Controller", "STM32G0"], ["Interface", "SMBus"]],
    objective: "Give the headset computer a way to read state of charge and battery protection flags.",
    approach: "The proposed design pairs a BQ40Z50 evaluation board with an STM32G0. The microcontroller would read the pack over SMBus and pass the relevant state to the headset computer.",
    evidence: [
      {title: "System architecture", slot: "Power and telemetry diagram", image: "", alt: "", caption: ""},
      {title: "Bench assembly", slot: "Pack, evaluation board and MCU photograph", image: "", alt: "", caption: ""},
      {title: "Verification", slot: "SMBus capture and observed register value", image: "", alt: "", caption: ""}
    ],
    result: "", repo: "", report: ""
  },
  {
    id: "rc-platform", code: "EMB-02", title: "Wireless RC platform",
    field: "Embedded systems", status: "Prototype",
    summary: "A two-board ESP32-S3 platform for wireless commands and motor control.",
    cover: "assets/radio.svg", coverAlt: "Concept drawing of two radio modules connected by a wireless link",
    coverCaption: "Controller and vehicle radio · concept drawing",
    specs: [["MCU", "ESP32-S3"], ["Radio", "ESP-NOW"], ["Driver", "L298N"], ["Supply", "2S LiPo"]],
    objective: "Move control inputs from a handheld board to the vehicle and drive its two motor channels.",
    approach: "One ESP32-S3 sends commands over ESP-NOW. The receiver connects to an L298N motor driver.",
    evidence: [
      {title: "Signal path", slot: "Transmitter and receiver wiring diagram", image: "", alt: "", caption: ""},
      {title: "Implementation", slot: "Controller and chassis photograph", image: "", alt: "", caption: ""},
      {title: "Verification", slot: "Motor-channel test and observation", image: "", alt: "", caption: ""}
    ],
    result: "", repo: "", report: ""
  },
  {
    id: "fpga-display", code: "RTL-03", title: "FPGA position display",
    field: "Digital design", status: "Lab prototype",
    summary: "A Basys 3 display path that selects a position reading and drives a multiplexed seven-segment display.",
    cover: "assets/display.svg", coverAlt: "Concept drawing of a four-digit seven-segment display",
    coverCaption: "Seven-segment digit arrangement · illustration",
    specs: [["Board", "Basys 3"], ["HDL", "SystemVerilog"], ["Output", "7-segment"], ["Tools", "Vivado"]],
    objective: "Display a position count or angle on a four-digit FPGA board display.",
    approach: "A switch selects the value. Binary-to-BCD conversion feeds the digit selector and segment decoder.",
    evidence: [
      {title: "Datapath", slot: "RTL block diagram", image: "", alt: "", caption: ""},
      {title: "Implementation", slot: "Basys 3 display photograph", image: "", alt: "", caption: ""},
      {title: "Verification", slot: "Labelled waveform and expected digits", image: "", alt: "", caption: ""}
    ],
    result: "", repo: "", report: ""
  }
];
