---
title: PiVision
category: Solo final year project
summary: A self-hosted home security system on a Raspberry Pi 5 with face recognition, live streaming and a phone app that alerts you within 8 to 12 seconds.
tech: [Python, Flask, OpenCV, dlib, React Native, TypeScript, Firebase, Azure, Raspberry Pi 5]
order: 1
repo: https://github.com/sarbulandd/PiVisionApp
cover: ../../assets/pivision.png
---

## What I built

A home security system that runs on a Raspberry Pi 5 with a PIR motion sensor and a NoIR night-vision camera. A 14-endpoint Flask REST API talks to a cross-platform React Native app written in TypeScript.

- Motion triggers snapshot and video capture, then dlib face recognition.
- Captures upload to Azure Blob Storage. The app gets known, unknown or motion-only push notifications that open straight to the alert.
- Live HLS streaming runs through FFmpeg with a face-detection overlay, Firebase authentication and secure remote access through an ngrok tunnel.

## Result

- 8 to 12 seconds from motion to an alert on the phone.
- 80% recognition accuracy (16 of 20 test images) with zero false positives.
- Nominated by academic staff for the 2026 Leeds Beckett Computing and Electronic Engineering Showcase, where I demonstrated it live to industry professionals.
