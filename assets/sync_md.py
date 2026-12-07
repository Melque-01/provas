import re, io, os, sys, json

BASE = r'C:\Users\melqu\Downloads\provas'
sys.stdout.reconfigure(encoding='utf-8')

raw = io.open(os.path.join(BASE, 'assets', 'data.js'), encoding='utf-8').read()
raw = raw[raw.index('=') + 1:].rstrip().rstrip(';')
data = json.loads(raw)

PATHS = {
    'os': os.path.join(BASE, 'SISTEMAS OPERACIONAIS', 'Questionario_50_Questoes_Sistemas_Operacionais.md'),
    'si': os.path.join(BASE, 'SEGURANÇA DA INFORMAÇÃO', 'Questionario_50_Questoes_Seguranca_da_Informacao.md'),
    'bd': os.path.join(BASE, 'BANCO DE DADOS', 'Questionario_50_Questoes_Banco_de_Dados.md'),
    'prog3': os.path.join(BASE, 'PROGRAMACAO III', 'Questionario_50_Questoes_Programacao_III.md'),
}

for sid, path in PATHS.items():
    text = io.open(path, encoding='utf-8').read()
    questions = {q['number']: q for q in data[sid]['sections'][0]['questions']}

    # Replace MC option blocks in Parte I
    lines = text.splitlines()
    out = []
    i = 0
    replaced = 0
    while i < len(lines):
        line = lines[i]
        m = re.match(r'^\*\*(\d+)\.\*\* ', line)
        if m and int(m.group(1)) in questions:
            out.append(line)
            i += 1
            # skip blank line after prompt if present
            if i < len(lines) and lines[i].strip() == '':
                out.append(lines[i])
                i += 1
            option_lines = []
            while i < len(lines) and re.match(r'^- \*\*[A-D]\)\*\* ', lines[i]):
                option_lines.append(lines[i])
                i += 1
            number = int(m.group(1))
            question = questions[number]
            for option in question['options']:
                out.append(f"- **{option['key']})** {option['text']}")
            replaced += 1
            continue
        out.append(line)
        i += 1
    text = '\n'.join(out) + '\n'

    # Update answer key letters for objective questions
    def replace_row(match):
        number = int(match.group(1))
        question = questions.get(number)
        if not question:
            return match.group(0)
        return f"| {number} | **{question['answer']}** |{match.group(3)}"

    text = re.sub(r'^\| (\d+) \| \*\*([A-D])\*\* \|(.*)$', replace_row, text, flags=re.M)

    io.open(path, 'w', encoding='utf-8', newline='\n').write(text)
    print(f'{sid}: replaced {replaced} MC option blocks')
