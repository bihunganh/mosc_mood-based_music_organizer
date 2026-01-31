MOSC – Mood-based Music Organizer

MOSC is a mood-based music application that helps users discover and listen to music that matches their current emotional state. Instead of manually creating multiple playlists for different moods, users simply select how they feel, and the app generates a suitable music list automatically.

This project is built as a personal portfolio project to demonstrate mobile/web development skills, API integration, and basic AI-driven logic.

🚀 Project Description

Many music listeners often skip songs because the current playlist does not match their mood. While platforms like Spotify and Apple Music offer curated playlists, they still require users to search and choose manually.

MOSC solves this problem by:

Allowing users to “check in” their current mood

Automatically generating a playlist that fits that mood

Supporting both online music platforms and local music playback

The goal of MOSC is not to replace existing music platforms, but to enhance the listening experience by making mood-based music selection fast and intuitive.

✨ Key Features (MVP)
🎭 Mood Selection

Users choose their current mood (e.g. Happy, Sad, Chill, Energetic)

Mood acts as the main input for playlist generation

🎵 Spotify Integration

Connects to Spotify using Spotify Web API

Generates a mood-based playlist from Spotify’s music catalog

Redirects users to Spotify to play the generated playlist

📁 Local Music Mode

Scans music files stored on the user’s device

Categorizes songs based on predefined mood rules

Plays music directly inside the app

🎧 Music Player (Basic)

Play / Pause

Next / Previous track

Display current song information

🧠 How Mood-Based Recommendation Works

MOSC uses a rule-based + metadata-driven approach in its MVP version:

Mood is mapped to music attributes such as:

Tempo

Energy level

Genre

For Spotify mode:

Spotify audio features (energy, valence, tempo) are used

For local music mode:

Mood is inferred from song metadata (genre, BPM if available)

Future versions may integrate machine learning models for deeper emotion analysis.

🛠️ Tech Stack
Frontend

React (with Vite)

HTML5 / CSS3 / JavaScript

APIs & Services

Spotify Web API

OAuth 2.0 Authentication

Audio

HTML5 Audio API (for local playback)

Tools

Git & GitHub

Figma (UI/UX design & wireframe)

📱 Project Scope

Personal project for learning and portfolio purposes

Not intended for commercial use

No admin system

No public user-generated content

🧪 Future Improvements

AI-based emotion detection from text or facial expressions

Machine learning recommendation model

User listening history & mood analytics

Cross-platform mobile app (React Native / Flutter)

📌 Why This Project Matters

This project demonstrates:

Real-world API integration

Clear MVP definition

User-centered feature design

Practical problem-solving mindset

MOSC reflects my interest in mobile/web development, music technology, and AI-assisted user experiences.

👤 Author

Hung Anh
Final-year Information Technology student
Personal project for learning & job application purposes