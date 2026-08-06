import Microphone from "./microphone";
import PitchDetectorService from "./pitch-detector";
import NoteMapper from "./notes-mapper";
import NoteValidator from "./note-validator";
import DirectionMapper from "./direction-mapper";

class AudioManager {
    constructor(gameMode) {
        this.mode = gameMode;
        this.microphone = new Microphone();

        this.audioContext = null;
        this.source = null;
        this.analyser = null;
        this.pitchDetector = null;
        this.noteMapper = new NoteMapper();
        this.directionMapper = new DirectionMapper(gameMode.noteMapping);
        this.onDirectionDetected = null;
        this.audioLoop = null;
        this.noteValidator = new NoteValidator({
            clarityThreshold: 0.9,
            cooldown: 200,
            stabilityFrames: 3,
        });

        // Observer pattern state
        this._listeners = new Set();
        this._lastEmittedSnapshot = null; // last snapshot sent to subscribers
        this._latestSnapshot = {
            microphoneConnected: false,
            note: null,
            direction: null,
            clarity: null,
        };
    }

    // Subscribe to minimal audio state updates. Returns an unsubscribe function.
    subscribe(callback) {
        if (typeof callback !== "function") {
            return () => {};
        }
        this._listeners.add(callback);
        // Immediately invoke with current state so UI can initialize.
        try {
            callback(this._buildCurrentSnapshot());
        } catch (e) {
            console.error("[AudioManager] subscriber callback error:", e);
        }
        return () => this.unsubscribe(callback);
    }

    unsubscribe(callback) {
        this._listeners.delete(callback);
    }

    _buildCurrentSnapshot() {
        return {
            microphoneConnected: !!(this.microphone && this.microphone.stream),
            note: this._latestSnapshot.note ?? null,
            direction: this._latestSnapshot.direction ?? null,
            clarity: this._latestSnapshot.clarity ?? null,
        };
    }

    // Emit only when microphone, validated note, or direction changed.
    _emitIfChanged(snapshot) {
        const last = this._lastEmittedSnapshot;
        const hasChanged =
            !last ||
            last.microphoneConnected !== snapshot.microphoneConnected ||
            last.note !== snapshot.note ||
            last.direction !== snapshot.direction;

        if (!hasChanged) return;

        this._lastEmittedSnapshot = snapshot;

        for (const listener of this._listeners) {
            try {
                listener(snapshot);
            } catch (e) {
                console.error("[AudioManager] error notifying subscriber:", e);
            }
        }
    }

    stop() {
        if (this.audioLoop) {
            clearInterval(this.audioLoop);
            this.audioLoop = null;
        }
        // On stop we consider the microphone disconnected and clear displayed note/direction/clarity.
        this._latestSnapshot = {
            microphoneConnected: false,
            note: null,
            direction: null,
            clarity: null,
        };
        const snapshot = this._buildCurrentSnapshot();
        this._emitIfChanged(snapshot);
    }

    async initialize() {

        if (this.audioLoop) {
            return;
        }

        // Attempt to connect microphone and emit mic state change immediately.
        try {
            await this.microphone.connect();
            this._latestSnapshot.microphoneConnected = !!(this.microphone && this.microphone.stream);
            this._emitIfChanged(this._buildCurrentSnapshot());
        } catch (e) {
            this._latestSnapshot.microphoneConnected = false;
            this._latestSnapshot.note = null;
            this._latestSnapshot.direction = null;
            this._latestSnapshot.clarity = null;
            this._emitIfChanged(this._buildCurrentSnapshot());
            throw e;
        }

        this.audioContext = new AudioContext();

        this.source =
            this.audioContext.createMediaStreamSource(
                this.microphone.stream
            );

        this.analyser =
            this.audioContext.createAnalyser();

        this.source.connect(this.analyser);

        this.analyser.fftSize = 2048;

        this.pitchDetector =
            new PitchDetectorService(
                this.audioContext.sampleRate
            );

        this.pitchDetector.initialize(
            this.analyser.fftSize
        );

        this.audioLoop = setInterval(() => {
            const buffer = this.getAudioData();

            const [frequency, clarity] =
                this.pitchDetector.detect(buffer);

            const note = this.noteMapper.map({
                frequency,
                clarity,
            });

            const validNote = this.noteValidator.validate(note);

            // Prepare normalized validated snapshot fields (do not duplicate detection logic in UI).
            let validatedNote = null;
            let validatedClarity = null;
            let mappedDirection = null;

            const micConnected = !!(this.microphone && this.microphone.stream);

            if (validNote) {
                validatedNote = validNote.note ?? null;
                validatedClarity = validNote.clarity ?? null;
                mappedDirection = this.directionMapper.map(validatedNote);

                // Update latest snapshot only when we have a validated note.
                this._latestSnapshot = {
                    microphoneConnected: micConnected,
                    note: validatedNote,
                    direction: mappedDirection,
                    clarity: validatedClarity,
                };

                // Debug: single consolidated log to inspect mapping resolution
                console.log('[AudioDebug] Detected note:', validatedNote, '\nCurrent mode:', this.mode && this.mode.name, '\nMapping:', this.directionMapper && this.directionMapper.mapping, '\nDirection:', mappedDirection);

                // Notify subscribers only when microphone/note/direction changed (clarity does not trigger emission alone).
                this._emitIfChanged(this._buildCurrentSnapshot());

                // Existing gameplay callback behavior remains unchanged.
                if (mappedDirection && this.onDirectionDetected) {
                    this.onDirectionDetected(mappedDirection);
                }
            } else {
                // No valid note in this frame: do not clear existing displayed note/direction/clarity.
                // However, if microphone connection changed, emit that change.
                if (this._latestSnapshot.microphoneConnected !== micConnected) {
                    this._latestSnapshot.microphoneConnected = micConnected;
                    this._emitIfChanged(this._buildCurrentSnapshot());
                }
            }
        }, 100);

    }

    getAudioData() {
        const buffer =
            new Float32Array(
                this.analyser.fftSize
            );

        this.analyser.getFloatTimeDomainData(buffer);

        return buffer;
    }
}

export default AudioManager;