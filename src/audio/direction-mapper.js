class DirectionMapper {
  constructor(noteMapping) {
    this.mapping = noteMapping;
  }

  map(note) {
    return this.mapping[note] ?? null;
  }
}

export default DirectionMapper;