# Parrot Zik 3 Web

An unofficial control panel for Parrot Zik 3 headphones that runs in the browser. No phone or official app required.

The UI is in Russian.

| Noise | Sound | System |
| --- | --- | --- |
| ![Noise tab](docs/noise.png) | ![Sound tab](docs/sound.png) | ![System tab](docs/system.png) |

## Features

**Now playing:** track title, artist and a play/pause button.

**Noise**
- Battery level
- Five modes, from Street+ to maximum noise cancellation
- Auto noise control and phone mode

**Sound**
- Equalizer wheel with smooth blending between Deep, Punchy, Club, Vocal, Cristal and Pop
- Smart Audio Tune and audio delay
- Spatial sound: angle and room

**System**
- Pause when taken off, auto power off, auto connection
- Voice prompts and flight mode
- Device info: Bluetooth name, firmware, PI, type

Tested with firmware 3.07.

## Requirements

- A desktop browser with Web Serial and Bluetooth RFCOMM support, such as Chrome or Edge
- Headphones already paired with the system

## Running

```bash
bun install
bun build --compile --target=browser --minify ./src/app/index.html --outdir=dist
```

Open the address printed in the console and connect to your headphones.

## Protocol

Bluetooth RFCOMM, service UUID `8b6814d3-6ce7-4498-9700-9312c1711f64`.

To open a session, send `00 03 00` and read 3 bytes.

| Direction | Frame |
| --- | --- |
| Request | length (2 bytes, big-endian), `0x80`, ASCII string |
| Response | length (2 bytes), 5 header bytes, XML |

The length includes the whole frame.

```
GET /api/system/battery/get
SET /api/audio/noise_control/set?arg=anc&value=2
```

- Do not URL-encode arguments: the headphones reject `%2C` in place of a comma.
- A rejected request returns `<answer ... error="true"/>`.
- `<notify path="..."/>` arrives on its own or inside an `<answer>`, and means the value should be read again.
- Pipelining works: responses to batched GET requests arrive in request order.

### Equalizer

`/api/audio/thumb_equalizer/value/set?arg=g1,g2,g3,g4,g5,r,theta`

`g1`–`g5` are the gains of five bands (-12 to 12), `r` (0–100) and `theta` (0–359) are the position of the dot. Only `r` and `theta` can be read back.

The sector profiles in this project are custom and are not Parrot's original presets.

## Credits

- [Zik Bluetooth Protocol](https://www.dpin.de/nf/computer-it-nerdine-geek/geraete-devices-toys/parrot-zik2/bluetooth-protocol/) notes by Nicole Faerber

Not affiliated with Parrot.