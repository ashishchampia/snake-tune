class Microphone {
  constructor() {
    this.stream = null;
  }

  async connect() {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      console.log("🎤 Microphone Connected");

      return this.stream;
    } catch (error) {
      console.error("Microphone Error:", error);
      throw error;
    }
  }
}

export default Microphone;