"""Validate the demo's pair layout, exact frame counts, and media stream decodability."""
import json
from pathlib import Path
import subprocess
import sys
root=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent
records=[json.loads(x) for x in (root/'meta/metadata.jsonl').read_text().splitlines()]
assert len(records)==3
assert len({q['sample_id'] for q in records})==3
for i,r in enumerate(records,19201):
 assert r['sample_id']==f'sample_{i:06}'
 for k in ('video_path','project_path','project_entry','assets_path'):
  p=Path(r[k]);assert not p.is_absolute() and '..' not in p.parts and (root/p).exists(),p
 v=root/r['video_path']
 o=json.loads(subprocess.check_output(['ffprobe','-v','error','-count_frames','-show_streams','-show_format','-of','json',str(v)]))
 stream=o['streams'][0]
 assert (len(o['streams']),stream['width'],stream['height'],stream['avg_frame_rate'],stream['codec_name'])==(1,1920,1080,'24/1','h264')
 assert stream['pix_fmt'] in {'yuv420p','yuvj420p'}
 assert int(stream['nb_read_frames'])==r['render_config']['frames']==r['duration']*24
 assert float(o['format']['duration'])==r['duration']
 subprocess.run(['ffmpeg','-v','error','-xerror','-i',str(v),'-f','null','-'],check=True)
 print(r['sample_id'],r['title'],r['render_config']['frames'],'frames',r['duration'],'s; full decode PASS')
