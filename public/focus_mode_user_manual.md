# FlowState - End User Manual

Welcome to **FlowState** (Focus Screen), a minimalist, local-first ambient Pomodoro timer designed to help you eliminate distractions, find your focus, and enter a state of deep flow. 

This user manual outlines the features, interface elements, and options available in FlowState.

---

## 🚀 Getting Started

FlowState runs directly in your web browser. When you open the application, you are greeted with a clean, dark interface optimized to prevent screen glare and minimize visual fatigue.

1. **Start Focus Session**: Click the large central **Play** button. The timer will begin to count down, the background visualizer orbs will begin breathing, and your selected focus audio will play.
2. **Pause Focus Session**: Click the central **Target** button while a session is active. This will temporarily pause the timer and the sound.
3. **Reset Timer**: Open the timer options from the footer (click `Timer: XX:XX`) and click **Reset Timer**.

---

## 🎨 User Interface & Interaction Guide

FlowState is built around a distraction-free philosophy. The interface automatically adapts to your activity:

### 1. Minimalist Pomodoro Timer
* Displays the remaining time in `MM:SS` format.
* Shown in large typography above the focus button and mirrored as a smaller indicator in the footer.
* **Auto-Dimming**: To minimize distraction while working, if you do not move your cursor (or touch the screen) for **2.5 seconds** during an active session, the interface elements (header, footer, buttons) will fade away, and the timer will fade to an extremely dim, ambient state (3% opacity).
* **Waking the UI**: Simply move your mouse or touch the screen to bring back all interactive controls.

### 2. Ambient Glowing Orbs
* Sub-layer glowing orbs of Indigo/Violet and Emerald/Cyan transition based on the session state.
* During active focus, the orbs activate with soothing, asynchronous breathing motions to create a calming, ambient environment.

### 3. Integrated Audio Controls
* **Volume Slider**: Fades in near the bottom of the viewport when your cursor moves near the bottom (or is active on mobile touch screens). Drag the slider to adjust sound volume.
* **Volume Icon**: Dynamic icon changes (`Volume High`, `Volume Low`, `Mute`) matching your current level.

---

## ⚙️ Configuration Options

You can customize your session settings using the interactive links in the footer at the bottom of the screen.

### ⏲️ Session Duration Settings
Click **Timer: [XX:XX]** in the bottom-right footer to open the duration menu:
* **15 Minutes**: Ideal for short tasks or quick focus blocks.
* **25 Minutes** *(Default)*: The standard Pomodoro length.
* **50 Minutes**: For deeper, extended working sessions.
* **Reset Timer**: Restores the session duration back to the initial setting.

### 🎵 Ambient Sound Settings
Click **Sound: [Track Name]** in the bottom-right footer to cycle through ambient sounds:
* **Lofi Beats**: Streamed audio that creates a relaxed atmosphere.
  > [!TIP]
  > **Custom Track Support**: You can drop your own audio file named `ambient.mp3` directly into the application's root directory, and FlowState will automatically route the "Lofi Beats" option to play your custom local track!
* **Brownian Focus**: Soothing, deep brown noise generated programmatically in the browser. Excellent for blocking out external conversations and office noise.
* **Silence**: Pure silence for traditional, quiet Pomodoro tracking.

---

## 🧠 Smart Offline Features & Resilience

FlowState is fully optimized to run completely offline with absolute user privacy:

* **Zero-Network Chime Notification**: When the timer reaches `00:00`, a beautiful, crystalline triad bell chime (A5 major chord) is synthesized programmatically using the browser's Web Audio API. It does not require any external sound assets or network connection to play.
* **Intelligent Network Fallback**: If you choose "Lofi Beats" and your internet connection drops (or the streaming server is unreachable), FlowState will display a status message and automatically switch to programmatically generated **Brownian Focus** noise so your focus session remains completely uninterrupted.
