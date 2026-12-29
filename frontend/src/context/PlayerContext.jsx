import { createContext, useContext, useEffect, useRef, useState } from "react";

const PlayerContext = createContext(null);
export const usePlayer = () => useContext(PlayerContext);

export function PlayerProvider({ children }) {
  const audioRef = useRef(new Audio());
  const [queue, setQueue] = useState([]);
  const [index, setIndex] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [error, setError] = useState("");

  const track = queue[index] || null;

  function start() {
    audioRef.current.play().catch((err) => {
      if (err.name !== "AbortError") setError("This track could not be played.");
    });
  }

  function load(list, i) {
    const audio = audioRef.current;
    setQueue(list);
    setIndex(i);
    setError("");
    setTime(0);
    setDuration(0);
    audio.src = list[i].uri;
    start();
  }

  // Clicking the current track pauses or resumes it.
  function play(list, i) {
    if (track && list[i]._id === track._id) toggle();
    else load(list, i);
  }

  function toggle() {
    if (!track) return;
    if (audioRef.current.paused) start();
    else audioRef.current.pause();
  }

  function next() {
    if (index < queue.length - 1) load(queue, index + 1);
  }

  function previous() {
    // Like most players: restart the track first, go back only near the start.
    if (audioRef.current.currentTime > 3 || index === 0) audioRef.current.currentTime = 0;
    else load(queue, index - 1);
  }

  function seek(seconds) {
    audioRef.current.currentTime = seconds;
    setTime(seconds);
  }

  useEffect(() => {
    audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    const handlers = {
      play: () => setPlaying(true),
      pause: () => setPlaying(false),
      timeupdate: () => setTime(audio.currentTime),
      durationchange: () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0),
      error: () => setError("This track could not be played."),
    };
    Object.entries(handlers).forEach(([name, fn]) => audio.addEventListener(name, fn));
    return () => Object.entries(handlers).forEach(([name, fn]) => audio.removeEventListener(name, fn));
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    audio.addEventListener("ended", next);
    return () => audio.removeEventListener("ended", next);
  });

  // Stop the music when the player goes away (log out).
  useEffect(() => () => audioRef.current.pause(), []);

  const value = {
    track, playing, time, duration, volume, error,
    hasNext: index < queue.length - 1,
    play, toggle, next, previous, seek, setVolume,
  };
  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}
