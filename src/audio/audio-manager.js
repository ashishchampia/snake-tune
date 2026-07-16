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

    }

    stop() {
    if (this.audioLoop) {
        clearInterval(this.audioLoop);
        this.audioLoop = null;
    }
}


    async initialize() {

        if (this.audioLoop) {
    return;
}
        await this.microphone.connect();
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

            const validNote =
                this.noteValidator.validate(note);

            if (!validNote) {
                return;
            }

            const direction =
                this.directionMapper.map(validNote.note);

            if (!direction) {
                return;
            }

            if (this.onDirectionDetected) {
                this.onDirectionDetected(direction);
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