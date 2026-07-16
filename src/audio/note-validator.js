class NoteValidator {
  constructor(options = {}) {
    this.clarityThreshold = options.clarityThreshold ?? 0.9;
    this.cooldown = options.cooldown ?? 200;
    this.stabilityFrames = options.stabilityFrames ?? 3;

    this.lastAcceptedNote = null;
    this.lastAcceptedTime = 0;

    this.noteHistory = [];
  }

  validate(note) {
    const rules = [
      this.isClearEnough,
      this.isDuplicate,
      this.isCoolingDown,
      this.isStable,
    ];

    for (const rule of rules) {
      if (!rule.call(this, note)) {
        return null;
      }
    }

    this.lastAcceptedNote = note.note;
    this.lastAcceptedTime = Date.now();

    return note;
  }

  isClearEnough(note) {
    return note.clarity >= this.clarityThreshold;
  }

  isDuplicate(note) {
    return note.note !== this.lastAcceptedNote;
  }

  isCoolingDown() {
    return (
      Date.now() - this.lastAcceptedTime >=
      this.cooldown
    );
  }

  isStable(note) {
    this.noteHistory.push(note.note);

    if (this.noteHistory.length > this.stabilityFrames) {
      this.noteHistory.shift();
    }

    if (
      this.noteHistory.length <
      this.stabilityFrames
    ) {
      return false;
    }

    return this.noteHistory.every(
      (savedNote) => savedNote === note.note
    );
  }
}

export default NoteValidator;