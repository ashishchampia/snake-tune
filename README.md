# Snake Tune

Snake Tune is a React + Vite application that turns guitar note detection into a unique snake game control experience. Players steer the snake using musical notes captured through the browser microphone.

## Overview

- React and Vite power the front-end application.
- The game uses live audio input to detect pitch from the microphone.
- Detected notes are mapped to movement directions and drive the snake gameplay.

## Key Features

- Real-time pitch detection for guitar notes.
- Music-driven control scheme for the snake game.
- Modular architecture with separate game engine and audio subsystems.
- Built with fast development tooling via Vite.

## Project Structure

- `src/game/` contains core game logic for `GameEngine`, `Snake`, `Food`, and `Board`.
- `src/audio/` contains the audio pipeline with `AudioManager`, `PitchDetectorService`, `NoteMapper`, `NoteValidator`, and `DirectionMapper`.
- `src/components/` contains the React canvas UI and game presentation.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Documentation

See the `docs/` directory for additional project documentation:

- `docs/ARCHITECTURE.md`
- `docs/ROADMAP.md`
- `docs/CHANGELOG.md`

Also see `AGENTS.md` for collaboration guidelines and project workflow notes.

## Contributing

Contributions are welcome. File issues or pull requests for gameplay improvements, audio detection accuracy, UI polish, and documentation.

When adding new features, update the relevant docs and changelog entries to keep the project roadmap and architecture current.
