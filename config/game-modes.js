const GAME_MODES = {
  EASY: {
    name: "Easy",
    speed: 500,
    wrapAround: true,
    selfCollisionEnabled: true,
    obstacleCount: 0,
    noteMapping: {
      E: "UP",
      A: "RIGHT",
      D: "DOWN",
      G: "LEFT",
    },
  },


  MEDIUM: {
    name: "Medium",
    speed: 400,
    wrapAround: false,
    selfCollisionEnabled: true,
    obstacleCount: 3,
    noteMapping: {
      B: "UP",
      C: "RIGHT",
      F: "DOWN",
      A: "LEFT",
    },
  },


  HARD: {
    name: "Hard",
    speed: 300,
    wrapAround: false,
    selfCollisionEnabled: true,
    obstacleCount: 8,
    noteMapping: {
      "C#": "UP",
      "D#": "RIGHT",
      "F#": "DOWN",
      "G#": "LEFT",
    },
  },

};

export default GAME_MODES;
