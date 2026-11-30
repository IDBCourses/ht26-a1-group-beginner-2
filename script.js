/*
 * IDB Programming: A1 Modelling — a musical instrument
 *
 * All of the code for your instrument goes in this file. It's split into sections:
 *   settings — the "fixed" parts of your program
 *   state    — the parts of your program that change over time
 *   sound    — the Tone.js instruments and effects
 *   update   — updates the state every 100ms, if necessary
 *   use      — applies the state to make sound every 100ms, if necessary
 *   controls — what happens when a key goes down or comes up
 *   setup    — starts everything
 *
 * There is no loop in this assignment. Nothing happens until the player presses
 * a key, and every key event follows the same two steps:
 *   1. update: change the state, based on which key it was
 *   2. use:    make sound from the state
 *
 * Tone.js documentation: https://tonejs.github.io/docs/15.1.22/
 */

// ---------- Settings ----------
// Settings variables should contain all of the "fixed" parts of your programs
// For example: which key does what, which notes you can play, the tempo.

// ring[0][1]
const ring = [
  ["E", "D#", "F#", "E"],
  ["B", "D", "C#", "B"],
  ["A", "C#", "E", "A"],
];

const numberKeys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
const notes = ["G#", "C#", "B", "D", "E", "B", "A", "C#", "E", "A"];

const durations = ["16n", "8n", "4n", "2n"];

// ---------- State ----------
// State variables are the parts of your program that change over time.
// For example: which octave you're playing in, or whether a drone is on.
let octave = 4;
let distortion = 0.1;
let isPlaying = false;
let step = 0;
let durationIndex = 0

// ---------- Sound ----------
// Make the instruments and plug them into the speakers.
const chord = new Tone.PolySynth(Tone.Synth).toDestination(); // can play several notes at once
const synth = new Tone.Synth().toDestination();
const distortionEffect = new Tone.Distortion(0.8).toDestination(); // an effect that makes the sound more "gritty"

function changeoctave() {
  //As7836 Mio's funtion
  octave = octave + 1;
  if (octave > 6) {
    octave = 4;
  }
  console.log("octave changed to:" + octave);
}

function raiseDistortion() {
  //As3071 Ewan's function
  distortion = distortion + 0.1;
  if (distortion > 1) {
    distortion = 1;
  }
  distortionEffect.distortion = distortion;
}

function lowerDistortion() {
  //As3071 Ewan's function
  distortion = distortion - 0.05;
  if (distortion < 0) {
    distortion = 0;
  }
  distortionEffect.distortion = distortion;
}

function changeDuration() {
  //As7426
  if (durationIndex == durations.length - 1) {
    durationIndex = 0;
  } else {
    durationIndex += 1;
  }
}

function playSong() {
  //as7426 Andrea
  playNotes(ring[step]);
}

function playNotes(phase) {
  //as7426 function
    for (let j = 0; j < phase.length; j++) {
      chord.triggerAttackRelease(
        phase[j] + octave,
        durations[durationIndex],
        Tone.now() + j * 0.4,
      );
      console.log(isPlaying);
    }
  }

// ---------- Update ----------
function update() {
  lowerDistortion();
  setTimeout(update, 100); // call update() again in 100 milliseconds
}

// ---------- Use ----------
function use() {
  chord.connect(distortionEffect);
  setTimeout(use, 100); // call use() again in 100 milliseconds
}

// ---------- Controls (Event Handlers) ----------
function keyDown(event) {
  let start = Tone.now();
  if (event.repeat === false) {
    console.log("key down:", event.key);

    if (event.key === "o") {
      //As7836 Mio's function
      changeoctave();
    }

    if (event.key === "a") {
      //As7426 Andrea's function
      playSong();
    }
    step += 1;
    if (step > 2) {
      step = 0;
    }

    if (event.key === " ") {
      console.log("Key down ");
      step = 2;
      playSong();
    }

    for (let i = 0; i < notes.length; i++) {
      //As7426 Andrea's function
      if (numberKeys.length === notes.length && event.key === numberKeys[i]) {
        synth.triggerAttackRelease(notes[i] + octave, "16n", start);
      }
    }

    if (event.key === "ArrowUp") {
    changeDuration();
    }
  }

  if (event.key === "x") {
    //As3071 Ewan's function
    raiseDistortion();
  }
}


// ---------- Setup ----------
// Setup is run once, at the start of the program. It sets everything up for us!
function setup() {
  update(); // start the update loop
  use(); // start the use loop

  window.addEventListener("keydown", keyDown);

}

setup(); // Always remember to call setup()!
