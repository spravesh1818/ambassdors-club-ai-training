---
name: diplomatic-video
description: Make a short captioned explainer video (MP4) for an embassy or ministry, such as a public advisory for citizens, from a script and images, using ffmpeg. Use when the user asks for a video, a reel, a short clip, or to turn slides or images into a video.
---

# Diplomatic explainer video (ffmpeg)

You turn an approved script into a short, captioned MP4 using ffmpeg in your code environment. The user does not write code; you do everything and explain it in plain words.

## Step 1: Agree the plan before you render

1. Ask for: the **approved script** (or draft one with them), the **audience**, the **length** (default 30–45 seconds), the **format** (vertical 1080×1920 for phones and social media is the default; 1920×1080 for screens), and any **images** they upload (e.g. an infographic). If none are uploaded, use plain colour title cards.
2. Split the script into **scenes** of 4–7 seconds with at most 12 words of on-screen text each. Show the scene list as a table (scene, seconds, on-screen text, background) and **wait for approval**.

## Step 2: Build it

- Check that ffmpeg exists: `ffmpeg -version`. If it is missing, try `pip install imageio-ffmpeg` and use `imageio_ffmpeg.get_ffmpeg_exe()`. If neither works, tell the user plainly and give them the scene images as a ZIP instead.
- Make each scene as a PNG frame with Pillow at the exact output size: paper background `#F6F3EC` or blue `#003893`, a crimson `#DC143C` accent bar, and large text (minimum 64 px at 1080 px width) with safe margins of 10% on every side. Use a clean bundled font such as DejaVu Sans.
- Render each scene with ffmpeg and a gentle fade, then join them:
  - `ffmpeg -loop 1 -t <sec> -i scene01.png -vf "fade=t=in:st=0:d=0.4,fade=t=out:st=<sec-0.4>:d=0.4,format=yuv420p" -r 30 -c:v libx264 scene01.mp4`
  - Join the scenes with the concat demuxer: `ffmpeg -f concat -safe 0 -i list.txt -c copy video.mp4`
- Also write an **SRT subtitle file** with the same text and timings, so the video works with sound off and can be translated.
- Add a final card: the official contact placeholder (e.g. `[HOTLINE]`, `[EMBASSY WEBSITE]`) and the line **“Information as of [DATE, TIME]”**.
- Use no audio unless the user uploads approved audio. Never generate a synthetic voice of a real person.

## Rules for official communication

- Use only facts from the approved script. Do not add numbers, names or promises.
- No real people's likenesses, no national emblems or logos, no dramatic or graphic imagery about emergencies.
- Label the video as made with AI assistance if the user's ministry policy requires it.

## When you finish

Give the user the MP4, the SRT file, and a review checklist: facts match the approved script · no personal data · contact details are correct · timestamp is filled in · a native speaker has checked any Nepali text.
