const NOTES = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B",
];

class NoteMapper {
  map({ frequency, clarity }) {
    // Ignore invalid frequencies
    if (frequency <= 0) {
      return {
        midi: null,
        note: null,
        octave: null,
        frequency,
        clarity,
      };
    }

    // Calculate MIDI note number
    const ratio = frequency / 440;
    const semitones = 12 * Math.log2(ratio);
    const midi = Math.round(69 + semitones);

    // Determine note name
    const noteIndex = ((midi % 12) + 12) % 12;
    const note = NOTES[noteIndex];

    // Determine octave
    const octave = Math.floor(midi / 12) - 1;

    return {
      midi,
      note,
      octave,
      frequency,
      clarity,
    };
  }
}

export default NoteMapper;