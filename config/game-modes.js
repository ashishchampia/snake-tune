const GAME_MODES = {
  EASY: {
    name: "Easy",
    speed: 500,
    wrapAround: true,
    selfCollisionEnabled: true,
    obstacleCount: 0,
    noteMapping: {
      C: "UP",
      D: "RIGHT",
      E: "DOWN",
      F: "LEFT",
    },
  },

  MEDIUM: {
    name: "Medium",
    speed: 350,
    wrapAround: false,
    selfCollisionEnabled: true,
    obstacleCount: 3,
    noteMapping: {
      C: "UP",
      D: "RIGHT",
      E: "DOWN",
      F: "LEFT",
    },
  },

  HARD: {
    name: "Hard",
    speed: 250,
    wrapAround: false,
    selfCollisionEnabled: true,
    obstacleCount: 8,
    noteMapping: {
      C: "UP",
      D: "RIGHT",
      E: "DOWN",
      F: "LEFT",
    },
  },
};

export default GAME_MODES;
