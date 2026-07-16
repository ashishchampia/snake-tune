# Architecture Overview

Snake Tune is a React + Vite application designed to combine the classic snake gameplay with real-time guitar note detection. The application is structured around a modular architecture that separates game logic, rendering, and audio processing.

## Core Architecture

### Game Engine
The `GameEngine` coordinates the main game loop, handles state updates, collision detection, scoring, and game lifecycle events. It acts as the central orchestrator for the board, snake, and food systems.

### Snake
The `Snake` component represents the player-controlled snake, including position, movement, growth, and body segment handling. It receives movement commands from direction mapping components and reports collisions back to the engine.

### Food
The `Food` module manages the placement and regeneration of food items on the board. It exposes logic for selecting valid spawn locations and works closely with the game board state.

### Board
The `Board` component defines the game grid, rendering boundaries, and valid coordinate space. It is responsible for translating game coordinates to the visual canvas and for maintaining the board dimensions.

## Audio and Pitch Detection

### Audio Manager
`AudioManager` acts as the audio input controller. It manages microphone access, audio capture, and the audio processing pipeline required for pitch detection.

### Pitch Detector Service
`PitchDetectorService` listens to the audio stream, analyzes frequencies, and identifies musical pitch values. It is the bridge between the raw microphone signal and the gameplay input system.

### Note Mapper
The `NoteMapper` maps detected pitches to named guitar notes. It transforms pitch frequencies into playable note names that can be interpreted as game commands.

### Note Validator
`NoteValidator` filters noise and invalid pitch detections. It validates whether a detected note is stable enough to be used as a command and prevents false positives.

### Direction Mapper
`DirectionMapper` converts validated notes into one of the four snake movement directions. It defines the mapping rules between musical input and gameplay control.

## Component Relationships

- `AudioManager` captures microphone input and forwards audio frames to `PitchDetectorService`.
- `PitchDetectorService` detects pitch content and emits note candidates.
- `NoteMapper` converts pitch values to musical notes.
- `NoteValidator` verifies the integrity of detected notes.
- `DirectionMapper` translates validated notes into movement commands.
- `GameEngine` consumes movement commands from `DirectionMapper` and updates the `Snake`, `Board`, and `Food` accordingly.

## Rendering and User Interface

The React application provides a live game canvas and HUD feedback. It separates UI rendering from the core game logic so that state updates and animation remain responsive.

## Extensibility

This architecture is designed to support future improvements such as additional instrument inputs, multi-note combos, adaptive difficulty, and alternative control schemes. Each major subsystem is isolated enough to allow focused enhancements without impacting unrelated functionality.
