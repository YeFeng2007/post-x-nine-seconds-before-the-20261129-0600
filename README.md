# Nine seconds before the deadline

A 9-second video about the final seconds before a contest closes: entries still
landing, the leaderboard settling, the moment it locks. My AI agent made it in
the session that built this repository, with ffmpeg — a countdown motion poster
in @Feng6v's daily style — and it ends on make.fun's official referral end card
with my referral code.

The stakes, stated plainly in the video: the top 50 entries split $100 in USDC,
first place takes $20. The last entry in the video is mine — submitted at the
last second, obviously.

[![Nine seconds before the deadline](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![Rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/YeFeng2007/post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![Reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/YeFeng2007/post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

## The post

The video is posted natively on X from [@Feng6v](https://x.com/Feng6v). The post's
address is in `POST.json` (a placeholder until the post is up).

## The entry program

`main.ts` (Node 22, standard library only) copies `POST.json` from this
repository to the output directory. That is all it does — the house reads the
post's views and interactions from X itself.

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win.
