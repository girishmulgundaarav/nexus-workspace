# SleekHabits End User Manual
Welcome to **SleekHabits**, your premium personal progress and wellness companion. SleekHabits is designed to help you build positive routines, track critical health indicators, achieve long-term goals, and gain insights into your lifestyle through interactive visualizations and intelligent coaching.

---

## 🧭 System Overview & Layout
SleekHabits organizes your self-improvement cycle into four specialized views accessible from the navigation selector in the page header:
1. **📋 Dashboard**: Your central command station. Access the quick log modal, run focus timers, track hydration, check sleep patterns, view mood curves, and complete scheduled daily habits.
2. **🎯 Goal Planner**: A structured goal workspace where you can break down major life achievements into milestones and granular subtasks.
3. **📈 Analysis**: A data-driven engine that aggregates logs to display habit completion rates, category distributions, and multi-variable correlations on interactive charts.
4. **🧠 AI Coach**: A dedicated page to consult with **SleekCoach**, your performance advisor. SleekCoach reviews your weekly logs, suggests custom habits, and keeps you motivated.

---

## 📋 The Dashboard & Premium Trackers
The Dashboard contains three high-fidelity tracker cards designed to help you log and manage core pillars of performance.

### 1. 🧠 Focus & Deep Work (Pomodoro Timer)
A highly immersive deep focus timer designed to block distractions and ease you into a state of flow.
* **Timer Presets**: Switch quickly between standard **25-minute** and **50-minute** Pomodoro intervals when the timer is paused.
* **Manual Log Adjustments**: Click the `+` or `-` buttons in the vertical adjustment bar to manually log or adjust focus minutes by **15-minute** increments.
* **Deep Focus Mode**: Click the **maximize (expand)** button to open the minimalist Deep Focus screen. This overlays the dashboard with a clean, ambient glowing timer and a flowing canvas wave visualization matching your remaining time.
* **Ambient Sound Synthesis**: Choose from three synthesized background soundscapes to help block external noise:
  - 🌧️ **Rain** (Low-pass filtered Brownian noise)
  - 🌊 **Ocean Waves** (Low-pass brown noise modulated by a low-frequency oscillator)
  - 🌌 **Space Drone** (Smooth triangle-wave chords modulated with a slow frequency sweeps filter)
* **Alarm Chimes**: Upon timer completion, a dual-tone sine-wave chime plays to signal it is time for a break. Focus time is automatically credited to your daily log.

### 2. 🛌 Sleep Tracker Heatmap
Visualizes your sleep duration and sleep consistency over a rolling 4-week window.
* **Heatmap Grid**: Displays a calendar grid representing the current week and the prior three weeks. Days are aligned Monday through Sunday.
* **Color Scaling**: Grid cells dynamically adjust color based on rest duration:
  - ⬜ *Light Gray / Blue*: No sleep logged
  - 🌸 *Light Pink*: Under 5 hours (deficit)
  - 🏵️ *Medium Pink*: 5 to 7 hours
  - 🔴 *Crimson*: 7 to 8.5 hours (optimal target)
  - 🔥 *Deep Ruby*: 8.5+ hours
* **Interactive Logging**: Click any grid square to open the inline sleep logger overlay. Input your sleep duration in hours (e.g., `7.5` or `8`) and click **Save** to update the log instantly.
* **Weekly Stat Summary**: Displays cumulative sleep hours logged over the past 7 days to keep track of your weekly sleep debt.

### 3. 🎭 Mood & Energy Curve
Tracks your emotional state and energy level trends to help you identify productivity cycles.
* **Emotional Ratings**: Log your daily wellness using five levels:
  - ✨ **Peak**: High energy and exceptional focus
  - ⚡ **High**: Good energy and active output
  - 😊 **Good**: Stable, pleasant state
  - 😐 **Meh**: Low motivation or mild fatigue
  - 😢 **Awful**: High stress or physical exhaustion
* **7-Day Trendline**: Renders a smooth, custom SVG Bezier curve showing mood fluctuations over the past week, helping you correlate mental states with habits or sleep logs.

### 4. 📋 Daily Habits Checklist
Lists habits scheduled for the active date.
* **Adding & Editing Habits**: Create habits categorized under **Mindfulness, Health, Fitness, Education, Nutrition, or Work**.
* **Progress-based Habits**: Adjust numeric habits (e.g., Gym workout time or pages read) using the inline `+` and `-` controls.
* **Boolean Habits**: Check the glassmorphic checkbox to complete simple yes/no habits.
* **Specialized Hydration Card**: A pre-loaded habit tracker that allows you to click quick-increment buttons to add **250ml** or **500ml** water portions toward your **3000ml (3L)** daily goal.

---

## ⚡ Daily Quick Log Center Modal
For frictionless, rapid logging, click the **"⚡ Quick Log"** button in the header date selector. This opens a unified dashboard modal.
1. **Wellness Overview**: Slide or enter values for sleep duration, select your mood rating, and click quick-add buttons for focus minutes or water intake.
2. **Habits Checklist**: Check off boolean habits or increment progress-based habits scheduled for today.
3. **Unified Submission**: Click **Save Daily Logs** to submit all metrics simultaneously, instantly updating the dashboard, awarding XP, and triggering confetti animations.

---

## 🎯 Goal Planner
The Goal Planner lets you step back from daily tasks and structure long-term growth.
* **Create Goals**: Define major goals with descriptions, categories, target dates, and priority levels.
* **Milestones**: Breakdown goals into distinct phases. E.g., *"Read 5 Books"* can have a milestone *"Finish Book 1"*.
* **Granular Subtasks**: Create nested todo subtasks for each milestone to keep items actionable.
* **XP Incentives**: Completing milestones awards high experience points, encouraging you to finish what you start.

---

## 🏆 Gamification, XP, & Badges
To keep tracking fun, every productive activity on SleekHabits rewards you with Experience Points (XP) to level up your character profile (displayed as a glowing progress ring around your user avatar in the header).

### XP Earning Rates
| Action | XP Awarded |
| :--- | :--- |
| **Complete a Daily Habit** | `+15 XP` |
| **Focus Session** | `+1 XP` per focus minute |
| **Log Sleep** | `+5 XP` per sleep hour |
| **Complete Goal Milestone** | `+100 XP` |
| **Complete Goal Subtask** | `+20 XP` |

* *Level progression requires exactly **300 XP** per level (e.g., Level 2 at 300 XP, Level 3 at 600 XP, etc.).*

### Achievement Badges
Unlock badges automatically as you hit consistency targets:
* 🧘 **Mindfulness Monk**: Complete any habit in the *Mindfulness* category 7 days in a row.
* ⚡ **Deep Flow Wizard**: Log 120+ minutes of total focus work in a single day.
* 👑 **Consistent King**: Achieve 100% completion of all scheduled habits on 3 separate days.
* 😴 **Healthy Sleeper**: Log between 7 and 9 hours of sleep on 5 separate days.
* 🎯 **Goal Crusher**: Fully complete any goal, including all milestones and subtasks.

---

## 📊 Analytics Engine
The **Analysis** tab compiles historical logging data into interactive charts powered by Recharts:
* **Weekly Completion Rates**: A line chart plotting the percentage of daily habits completed successfully over a rolling 7-day period.
* **Category Distribution**: A pie chart breaking down the proportions of active habits scheduled in different categories (Mindfulness, Health, Fitness, etc.).
* **Cross-Metric Correlation Explorer**: Plots continuous numeric values (sleep, focus, mood) alongside habit checkmarks (stepped binary line: 0 = incomplete, 1 = complete) to help you visually identify how habits influence your wellness metrics.

---

## 🤖 SleekCoach AI Assistant
* **Floating Widget**: Tap the bubble in the bottom-right of the dashboard to speak with SleekCoach. It watches active logging events, celebrates focus completions, updates you on your level-up progress, and offers quick-log options (like adding 250ml water in one click).
* **AI Coach View**: Access the dedicated Coach view for deep chats, custom habit recommendations, and structured analysis of your weekly logs.

---

## ⚙️ Custom Preferences
* **Light/Dark Mode**: Toggle the sun/moon button in the top-right header to switch themes.
* **Sound Settings**: Toggle the speaker icon in the top-right header to mute or unmute button clicks, success sounds, and timer alarms.
