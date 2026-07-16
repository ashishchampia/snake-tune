import { PitchDetector } from "pitchy";


class PitchDetectorService {
    constructor(sampleRate) {
        this.sampleRate = sampleRate;
        this.detector = null;
    }

    initialize(bufferSize) {
    this.detector =
        PitchDetector.forFloat32Array(
            bufferSize
        );
}

detect(buffer) {
    return this.detector.findPitch(
        buffer,
        this.sampleRate
    );
}

}

export default PitchDetectorService;