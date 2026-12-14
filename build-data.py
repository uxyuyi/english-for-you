# Genera data.js desde data/*.csv. Correr: python3 build-data.py
import csv, json, glob, os
words = []
for r in csv.DictReader(open('data/vocabulario-basico-1.csv', encoding='utf-8')):
    w = {'id': int(r['id']), 'nivel': r['nivel'], 'palabra': r['palabra'], 'tipo': r['tipo'], 'traduccion': r['traduccion']}
    if r['tipo'] in ('verbo', 'phrasal verb'):
        w['formas'] = {'base': r['palabra'], 'tercera': r['tercera_persona'], 'pasado': r['pasado'], 'participio': r['participio'], 'gerundio': r['gerundio']}
    words.append(w)
ids = {w['id']: w['palabra'] for w in words}
oraciones = {}
for f in sorted(glob.glob('data/oraciones-basico-1-*.csv')):
    perfil = os.path.basename(f)[len('oraciones-basico-1-'):-4]
    m = {}
    for r in csv.DictReader(open(f, encoding='utf-8')):
        assert ids[int(r['id'])] == r['palabra'], (f, r['id'])
        m[int(r['id'])] = {'en': r['oracion_en'], 'es': r['oracion_es']}
    assert len(m) == 200, f
    oraciones[perfil] = m
open('data.js', 'w', encoding='utf-8').write(
    '// Generado por build-data.py desde data/*.csv. No editar a mano.\n'
    'window.WORDS = ' + json.dumps(words, ensure_ascii=False) + ';\n'
    'window.SENTENCES = ' + json.dumps(oraciones, ensure_ascii=False) + ';\n')
print(len(words), 'palabras;', {k: len(v) for k, v in oraciones.items()})
