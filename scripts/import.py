"""Rebuild the browser bank from the author's four original Markdown files."""
import json
import re
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
source = Path(sys.argv[1]) if len(sys.argv) > 1 else root.parent
tasks = {}
exams = []
for exam in range(1, 5):
    text = (source / f'Examen blanc {exam}.md').read_text()
    key = json.loads((source / f'_partes/S{exam}_map.json').read_text())
    cases = {}
    for lo, hi, story in re.findall(r'### Étude de cas \d .*?(\d+) à (\d+).*?\n\n(.+)', text):
        for i in range(int(lo), int(hi)+1):
            cases[i] = story.replace('> **Contexte.** ', '').strip('*')
    assert len(cases) == (12 if exam == 4 else 10)
    answers = re.findall(r"(?m)^\*\*(\d+) · Réponse (.+?)\*\* · (.+?) · (\w+) (.+)\n(.+)\n\*À revoir : L'essentiel (\w+) · pièges (.*?)\*", text)
    questions = re.findall(r'(?ms)^\*\*(\d+)\.\*\* (.*?)\n(.*?)(?=^\*\*\d+\.\*\*|^#|^---|\Z)',text)
    assert len(answers) == len(questions) == len(key) == 180
    bank = []
    for i, ((n, prompt, body), (num, ans, domain, code, task, exp, ref, traps)) in enumerate(zip(questions, answers),1):
        check = key[n]
        assert n == num == str(i) and ref == code == check['code']
        assert ans.replace(' et ', ',') == check['ans'] and exp.strip() == check['exp'].strip()
        info = dict(domain=domain, name=task.strip(), traps=traps)
        assert tasks.setdefault(code, info) == info
        options = re.findall(r'(?m)^- ([A-E])\. (.+)', body)
        items = re.findall(r'(?m)^\d+\. (.+)', body)
        letters = [s for s, _ in options]
        assert letters == list('ABCDE'[:len(options)]) and len(letters) >= 2
        correct = re.findall('[A-E]', ans)
        assert set(correct) <= set(letters) and len(correct) == len(set(correct))
        if items:
            assert len(items)==len(correct)==len(letters)
            assert ans == ' '.join(f'{j}-{v}' for j,v in enumerate(correct,1))
        else:
            assert len(correct) == (2 if 'Choisissez 2' in prompt else 1)
        # Shuffling option letters also changed activity identifiers in these explanations.
        if (exam,i) in {(2,102),(3,39),(4,42),(4,43)}:
            raw = (source / f'_partes/S{exam}_{(i-1)//30+1}.md').read_text()
            exp = re.search(rf'(?m)^C\|{i}\|.\|R8\|(.+)',raw)[1]
        q = dict(prompt=re.sub(r'^\*\(.*?\)\* ', '', prompt), options=[v.strip() for _,v in options],
                 items=items, correct=correct, code=code, explanation=exp.strip())
        if i in cases:
            q['story'] = cases[i]
        if exam == 4 and i == 43:
            q['story'] = bank[-1]['prompt'].split(' Quelle est')[0]
        if 'Question graphique' in prompt or (exam,i)==(4,43):
            q['chart'] = f'{exam}-{42 if (exam,i)==(4,43) else i}'
        bank.append(q)
    exams.append(bank)
    print('Examen', exam, len(bank), 'questions vérifiées')
assert len(tasks) == 26
(root/'bank.js').write_text('const BANK = '+json.dumps(dict(tasks=tasks,exams=exams),ensure_ascii=False,indent=2)+';\n')
