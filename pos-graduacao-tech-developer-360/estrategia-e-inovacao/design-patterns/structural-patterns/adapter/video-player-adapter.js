import { VideoPlayer } from "./video-player";

export class VideoPlayerAdapter extends AudioPlayer {
    constructor() {
        super();

        this.videoPlayer = new VideoPlayer()
    }

    playAudio(fileName) {
        console.log("Adapter in action: using the VideoPlayer to reproduce the audio");

        this.videoPlayer.playMedia(fileName)
    }
}