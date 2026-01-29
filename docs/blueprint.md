# **App Name**: Priority Response AI

## Core Features:

- Emergency Input: Accepts and processes emergency request details via a web form.
- Priority Calculation: Calculates a priority score based on weighted factors (severity, time sensitivity, etc.).
- Real-time Sorting: Sorts emergencies in real time based on the calculated priority score, updating the display.
- Dispatch Recommendation: Generates recommendations for the best emergency unit and ETA, including a backup suggestion; the LLM acts as a tool to provide supporting details as needed to a human operator who makes the final call.
- Visual Priority Display: Displays the priority score visually with color-coding to highlight urgency.
- AI Explanation: Provides a text explanation of why an emergency case has a high priority, such as traffic delay risk.
- Firestore Integration: Utilizes Firestore for storing emergency requests and providing live updates to the dashboard.

## Style Guidelines:

- Primary color: Deep blue (#1E3A8A) to convey trust and authority.
- Background color: Light gray (#F5F5F5) for a clean and modern interface.
- Accent color: Bright red (#DC2626) for high-priority alerts and critical actions.
- Body and headline font: 'Inter', a grotesque-style sans-serif font suitable for both headlines and body text.
- Use clear and concise icons for different incident types and severity levels.
- Dashboard layout with high-priority cases at the top and clear separation of emergency inputs, analysis results, and active emergency lists.
- Subtle animations for status updates and priority changes to provide immediate feedback.