import json, io, sys
sys.stdout.reconfigure(encoding='utf-8')

s = io.open(r'C:\Users\melqu\Downloads\provas\assets\data.js', encoding='utf-8').read()
s = s[s.index('=') + 1:].rstrip().rstrip(';')
d = json.loads(s)

for sid in d:
    print('=' * 90)
    print(sid.upper())
    for q in d[sid]['sections'][0]['questions']:
        print(f"\nQ{q['number']} correct={q['answer']}")
        for o in q['options']:
            wc = len(o['text'].split())
            print(f"  {o['key']} [{wc:2d}w] {o['text']}")
