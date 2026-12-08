import re, json, io, sys, os
sys.stdout.reconfigure(encoding='utf-8')

BASE = r'C:\Users\melqu\Downloads\provas'

def read(path):
    return io.open(path, encoding='utf-8').read()

def slice_between(text, start_marker, end_marker=None):
    i = text.index(start_marker)
    if end_marker:
        j = text.index(end_marker, i)
        return text[i:j]
    return text[i:]

def parse_mc(section):
    questions = []
    current = None
    for line in section.splitlines():
        m = re.match(r'^\*\*(\d+)\.\*\* (.+)$', line)
        if m:
            if current:
                questions.append(current)
            current = {'number': int(m.group(1)), 'prompt': m.group(2).strip(), 'options': []}
            continue
        m = re.match(r'^- \*\*([A-D])\)\*\* (.+)$', line)
        if m and current:
            current['options'].append({'key': m.group(1), 'text': m.group(2).strip()})
    if current:
        questions.append(current)
    return questions

def parse_tf(section):
    questions = []
    for line in section.splitlines():
        m = re.match(r'^\*\*(\d+)\.\*\* (.+?) \*\*\( \) V \( \) F\*\*$', line)
        if m:
            questions.append({'number': int(m.group(1)), 'prompt': m.group(2).strip()})
    return questions

def parse_open(section):
    questions = []
    for line in section.splitlines():
        m = re.match(r'^\*\*(\d+)\.\*\* (.+)$', line)
        if m:
            questions.append({'number': int(m.group(1)), 'prompt': m.group(2).strip()})
    return questions

def parse_key_table(section, answer_re):
    rows = {}
    for line in section.splitlines():
        m = re.match(r'^\|\s*(\d+)\s*\|\s*\*\*(' + answer_re + r')\*\*\s*\|\s*(.+?)\s*\|$', line)
        if m:
            rows[int(m.group(1))] = {'answer': m.group(2), 'explanation': m.group(3).strip()}
    return rows

def parse_key_open(section):
    entries = {}
    parts = re.split(r'^\*\*(\d+)\.\*\*\s*', section, flags=re.M)
    for i in range(1, len(parts), 2):
        num = int(parts[i])
        body = parts[i+1].strip()
        body = re.split(r'\n---+\s*\n', body)[0].strip()
        entries[num] = body
    return entries

MC_TARGET_PATTERNS = {
    'os': 'BDCAACBDDCABCABDBDAC',
    'si': 'CADBDBACBCDAADBCDACB',
    'bd': 'BDACCABDDBCAABDCCBAD',
    'prog3': 'CDABBDACACBDDACBCDAB',
}

def shuffle_mc_answers(sid, questions):
    pattern = MC_TARGET_PATTERNS[sid]
    assert len(pattern) >= len(questions)
    for index, question in enumerate(questions):
        target = pattern[index]
        if question['answer'] == target:
            continue
        correct_text = next(o['text'] for o in question['options'] if o['key'] == question['answer'])
        others = [o['text'] for o in question['options'] if o['key'] != question['answer']]
        letters = [l for l in 'ABCD' if l != target]
        new_options = {target: correct_text}
        for letter, text in zip(letters, others):
            new_options[letter] = text
        question['options'] = [
            {'key': letter, 'text': new_options[letter]} for letter in 'ABCD'
        ]
        question['answer'] = target

def has_options(section):
    return re.search(r'^- \*\*[A-D]\)\*\* ', section, flags=re.M) is not None

def build_subject(path, sid, label, title, subtitle, description, id_prefix=None, section_titles=None):
    prefix = id_prefix or sid
    titles = section_titles or {}
    text = read(path)
    quiz, key = text.split('# Gabarito', 1)
    sec1 = slice_between(quiz, '## Parte I', '## Parte II')
    sec2 = slice_between(quiz, '## Parte II', '## Parte III')
    sec3 = slice_between(quiz, '## Parte III', '## Parte IV')
    sec4 = slice_between(quiz, '## Parte IV')

    mc = parse_mc(sec1)
    tf = parse_tf(sec2)
    short_is_mc = has_options(sec3)
    disc_is_mc = has_options(sec4)
    short = parse_mc(sec3) if short_is_mc else parse_open(sec3)
    disc = parse_mc(sec4) if disc_is_mc else parse_open(sec4)

    key_mc_sec = slice_between(key, '## Parte I', '## Parte II')
    key_tf_sec = slice_between(key, '## Parte II', '## Parte III')
    key_short_sec = slice_between(key, '## Parte III', '## Parte IV')
    key_disc_sec = slice_between(key, '## Parte IV')

    key_mc = parse_key_table(key_mc_sec, '[A-D]')
    key_tf = parse_key_table(key_tf_sec, '[VF]')
    key_short = parse_key_table(key_short_sec, '[A-D]') if short_is_mc else parse_key_open(key_short_sec)
    key_disc = parse_key_table(key_disc_sec, '[A-D]') if disc_is_mc else parse_key_open(key_disc_sec)

    for q in mc:
        q['type'] = 'mc'
        q['id'] = f'{prefix}-{q["number"]}'
        q['answer'] = key_mc[q['number']]['answer']
        q['explanation'] = key_mc[q['number']]['explanation']
        assert len(q['options']) == 4, (sid, q['number'], q['options'])
        assert [o['key'] for o in q['options']] == ['A', 'B', 'C', 'D']
    shuffle_mc_answers(sid, mc)
    for q in tf:
        q['type'] = 'tf'
        q['id'] = f'{prefix}-{q["number"]}'
        q['answer'] = key_tf[q['number']]['answer'] == 'V'
        q['explanation'] = key_tf[q['number']]['explanation']
    for q in short:
        q['type'] = 'mc' if short_is_mc else 'short'
        q['id'] = f'{prefix}-{q["number"]}'
        if short_is_mc:
            q['answer'] = key_short[q['number']]['answer']
            q['explanation'] = key_short[q['number']]['explanation']
            assert len(q['options']) == 4, (sid, q['number'], q['options'])
        else:
            q['answer'] = key_short[q['number']]
    for q in disc:
        q['type'] = 'mc' if disc_is_mc else 'disc'
        q['id'] = f'{prefix}-{q["number"]}'
        if disc_is_mc:
            q['answer'] = key_disc[q['number']]['answer']
            q['explanation'] = key_disc[q['number']]['explanation']
            assert len(q['options']) == 4, (sid, q['number'], q['options'])
        else:
            q['answer'] = key_disc[q['number']]

    assert len(mc) == 20 and len(tf) == 10 and len(short) == 10 and len(disc) == 10, (len(mc), len(tf), len(short), len(disc))

    return {
        'id': sid,
        'label': label,
        'title': title,
        'subtitle': subtitle,
        'description': description,
        'sections': [
            {'id': 'mc', 'title': titles.get('mc', 'Múltipla escolha'), 'type': 'mc', 'range': '1–20', 'questions': mc},
            {'id': 'vf', 'title': titles.get('vf', 'Verdadeiro ou falso'), 'type': 'tf', 'range': '21–30', 'questions': tf},
            {'id': 'short', 'title': titles.get('short', 'Resposta curta'), 'type': 'mc' if short_is_mc else 'short', 'range': '31–40', 'questions': short},
            {'id': 'disc', 'title': titles.get('disc', 'Discursivas'), 'type': 'mc' if disc_is_mc else 'disc', 'range': '41–50', 'questions': disc},
        ]
    }

os_data = build_subject(
    os.path.join(BASE, 'SISTEMAS OPERACIONAIS', 'Questionario_50_Questoes_Sistemas_Operacionais.md'),
    'os', 'Sistemas Operacionais', 'Sistemas de Arquivos',
    'Cap. 4 — Tanenbaum & Bos', 'Nomeação, estruturas, atributos, operações e diretórios.'
)
si_data = build_subject(
    os.path.join(BASE, 'SEGURANÇA DA INFORMAÇÃO', 'Questionario_50_Questoes_Seguranca_da_Informacao.md'),
    'si', 'Segurança da Informação', 'Segurança de Redes',
    'Firewalls, IDS/IPS, honeypot, NGFW e NAC', 'Defesa em profundidade, detecção e controle de acesso.'
)
bd_data = build_subject(
    os.path.join(BASE, 'BANCO DE DADOS', 'Questionario_50_Questoes_Banco_de_Dados.md'),
    'bd', 'Banco de Dados', 'PostGIS e Geoprocessamento',
    'PostgreSQL, PostGIS e análise espacial', 'Geoprocessamento, SQL, PostgreSQL/PostGIS, índices espaciais e raster.',
    id_prefix='bd-2026',
    section_titles={'short': 'Aplicação: SQL e PostGIS', 'disc': 'Análise e projeto'}
)
prog3_data = build_subject(
    os.path.join(BASE, 'PROGRAMACAO III', 'Questionario_50_Questoes_Programacao_III.md'),
    'prog3', 'Programação III', 'PHP, Adianti e UI/UX',
    'Linguagem Técnica de Programação III', 'PHP, orientação a objetos, Adianti Framework e interfaces.'
)

data = {'bd': bd_data, 'os': os_data, 'si': si_data, 'prog3': prog3_data}
out = 'const QUIZ_DATA = ' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n'
os.makedirs(os.path.join(BASE, 'assets'), exist_ok=True)
io.open(os.path.join(BASE, 'assets', 'data.js'), 'w', encoding='utf-8', newline='\n').write(out)
print('Wrote assets/data.js')
for key in data:
    subject = data[key]
    print(key, 'questions:', sum(len(s['questions']) for s in subject['sections']))
    print(key, 'MC answers:', ''.join(q['answer'] for q in subject['sections'][0]['questions']))
    print(key, 'TF answers:', ''.join('V' if q['answer'] else 'F' for q in subject['sections'][1]['questions']))
