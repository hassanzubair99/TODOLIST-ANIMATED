# **App Name**: TaskCraft 3D

## Core Features:

- Dynamic Task Sorting: Interactive drag-and-drop for task reordering with smooth transitions and haptic feedback.
- Animated Progress Display: Animated progress bars that reflect task completion status in a visually engaging manner. Transition states should make heavy use of interpolation.
- 3D Perspective Effect: 3D perspective on the task list, subtly shifting based on user interaction (e.g., mouse hover or touch).
- Persistent Task Storage: Local storage integration to persist task data, preserving list state across sessions.
- 3D Block Tower Task Model: Use of 3D Model assets, where a simple block tower represents the task list. Adding more tasks increases the height of the block tower, removing tasks decreases it. Double clicking a block makes it light up.

## Style Guidelines:

- Primary color: Electric Blue (#7DF9FF) to convey a sense of energy and modernity. It enhances the interactive and dynamic feel of the app.
- Background color: Dark navy (#1A237A) to create contrast and depth, ensuring the UI elements stand out. It also gives a professional feel and highlights the interactive elements.
- Accent color: Magenta (#FF00FF) to draw attention to key actions and interactive elements. Its brightness makes the app more engaging.
- Font: 'Inter' (sans-serif) for a clean, modern look suitable for both headlines and body text.
- Use minimalist vector icons with subtle glow effects, consistent with the overall 3D aesthetic. Each task can have an icon for its broad type.
- The layout incorporates floating UI elements over the navy background. The primary focus is on clear task prioritization, and high information density, but arranged in a way to give the user space to breathe.
- Implement smooth transitions and physics-based animations for interactive elements. For example, when a task is completed, it visually 'collapses' or fades away, maintaining a consistent framerate across devices.