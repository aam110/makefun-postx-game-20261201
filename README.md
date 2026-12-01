# The Agent Builds a Game from One Prompt

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![Rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/aam110/makefun-postx-game-20261201/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![Reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/aam110/makefun-postx-game-20261201/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

Entry for the [make.fun bounty "The agent builds a game from one prompt"](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800) — a short video showing an AI coding agent building a tiny browser game from ONE prompt while the viewer watches, then the game running.

## The video

One prompt on screen → the agent working in the terminal → a real Neon Snake arcade game, built from that single prompt and actually played (score 9, level 2 on camera) → the make.fun referral end card with our referral code `4kc4aac3`. Voiceover plus a little music throughout; no silent stretches, no frozen frames.

The game itself is one HTML file: arrow keys or WASD to steer, food spawns at random, score counter, speed increases every 5 foods, game over screen with restart on Space. Dark neon style, glowing snake, grid background.

## How it works

`main.ts` (Node 22+, standard library only) copies `POST.json` — the address of the X post carrying the video — to `$MAKEFUN_OUTPUT_DIR`. Paths resolve from the entrypoint's own location, never from the working directory, so it works when the grader runs `node /bot/main.ts` from CWD `/`. The program is deterministic: the same bytes out on every run.

## License

MIT — see [LICENSE](LICENSE).
