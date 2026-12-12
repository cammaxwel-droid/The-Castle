---
name: expressive-audio-finishing
description: Create non-overwriting audition edits and finished derivatives from existing audio when audibility, spectral shaping, found-sound layering, timing, loudness, or deliberate artistic expression are needed.
---

# Expressive Audio Finishing

Create an expressive audio derivative that stays traceable to preserved source material without touching the originals.

## Protect the Sources
- Read applicable project memory, inventories, and asset rules before creating a derivative.
- Hash or record an identifier for each selected input before editing.
- Never overwrite, rename, move, or normalize a source file in place.
- Use external or cross-project source material only when explicitly placed in scope.
- Save the audition derivative to a new, descriptive versioned path—do not wire it into a runtime, replace an active cue, or mark it final without separate approval.

## Diagnose Before Processing
Measure the primary source and any narrowly selected texture candidates first:
- Codec, sample rate, channel layout, duration, and bit depth.
- Integrated or representative loudness, mean level, sample peak, and true peak.
- Leading/trailing silence and meaningful internal holds.
- Spectral balance and whether the audibility issue is level, masking, bandwidth, playback, or a combination.

Keep intentional timing and silence unless asked to change them. A quiet track and a playback failure are separate issues; make a louder audition if requested, while noting that playback still depends on the delivery surface.

## Translate Artistic Metaphors Honestly
- When a prompt asks for physically impossible audible frequencies (such as ultraviolet or gamma-ray ranges), state the physical limit briefly and translate the intent into real audio choices: upper-harmonic excitation, octave-up texture, high-shelf emphasis, air-band detail, controlled saturation, transient brightness, stereo micro-delay, or spectral contrast.
- Keep energy within the production sample rate and avoid claiming ultrasonic effects.

## Build the Derivative
- Keep the original source recognizable and structurally dominant.
- Bring in only the supporting textures that genuinely help.
- Trim supporting clips around useful moments and reset timestamps before mixing.
- Shape layers for their role using high/low-pass filtering, pitch or tempo adjustments, gain, fades, and restrained stereo placement.
- Use gentle compression or limiting to control density and peaks without abrupt scare peaks, clipping, harsh upper-mid/high buildup, or runaway sub-bass.
- Pick loudness targets suited to the destination (for short audition cues, roughly `-16` to `-14 LUFS` with true peak at or below `-1` to `-1.5 dBTP` is a practical starting range, not a universal rule).
- Set or preserve the required duration, sample rate, channels, and delivery codec.

## Verify Before Delivery
Do not mark a technique as working until the rendered derivative passes all six checks:
1. Decodes cleanly without errors.
2. Matches the intended duration and format.
3. Meets target loudness and true-peak limits.
4. Leaves original source hashes completely unchanged.
5. Includes only authorized inputs.
6. Is delivered as a directly playable audition file.

Report key processing choices and objective check results concisely, and invite Cam to audition the result before another creative pass.
