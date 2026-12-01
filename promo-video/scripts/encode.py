# 녹화한 낱장(frames/)을 MP4 로 묶는다 — python promo-video/scripts/encode.py
# 낱장은 화면이 바뀔 때만 들어오므로, 낱장마다 다음 낱장까지의 시간을 적어 30fps 로 고르게 편다.
# ffmpeg 은 imageio-ffmpeg 패키지에 든 것을 쓴다 (python -m pip install imageio-ffmpeg).
import io
import json
import os
import subprocess
import sys

import imageio_ffmpeg

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FRAMES = os.path.join(ROOT, 'frames')
OUT = os.path.join(ROOT, 'output', sys.argv[1] if len(sys.argv) > 1 else 'jecheol-bapsang-intro.mp4')
os.makedirs(os.path.dirname(OUT), exist_ok=True)

index = json.load(io.open(os.path.join(FRAMES, 'index.json'), encoding='utf-8'))
lines = []
for now, after in zip(index, index[1:] + [None]):
    # 마지막 낱장은 0.5초 머문다
    hold = (after['at'] - now['at']) if after else 0.5
    lines.append(f"file '{now['file']}'\nduration {max(hold, 0.001):.4f}\n")
lines.append(f"file '{index[-1]['file']}'\n")
listing = os.path.join(FRAMES, 'list.txt')
io.open(listing, 'w', encoding='utf-8', newline='\n').write(''.join(lines))

length = index[-1]['at'] - index[0]['at'] + 0.5
print(f'낱장 {len(index)}장 · {length:.1f}초')
subprocess.run(
    [
        imageio_ffmpeg.get_ffmpeg_exe(), '-y', '-loglevel', 'error',
        '-f', 'concat', '-safe', '0', '-i', listing,
        '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '17',
        # 최대 1분 — 끝 장면은 멈춘 화면이라 넘치는 꼬리를 잘라도 된다
        '-t', '59.5',
        '-movflags', '+faststart', OUT,
    ],
    check=True, cwd=FRAMES,
)
print(OUT, f'{os.path.getsize(OUT) / 1e6:.1f} MB')
