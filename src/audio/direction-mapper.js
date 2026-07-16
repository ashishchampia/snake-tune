class DirectionMapper {
  constructor() {
    this.mapping = {
      C: "UP",
      D: "RIGHT",
      E: "DOWN",
      F: "LEFT",
    };
  }

  map(note) {
    return this.mapping[note] ?? null;
  }
}

export default DirectionMapper;