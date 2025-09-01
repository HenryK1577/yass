from flask import Flask, render_template, request, jsonify
import sqlite3
from init_db import init_db

app = Flask(__name__)

init_db()

@app.route('/')
def index():
    return render_template('index.html')  # Renders index.html

@app.route("/get_armor", methods=["POST"])
def get_armor():
    data = request.get_json()
    skills = data.get("prime_skills", [])

    conn = sqlite3.connect("wilds_data.db")
    cursor = conn.cursor()

    candidate_armor = []

    for skill in skills:
        name = skill['name']

        cursor.execute('''
    SELECT DISTINCT armor_pieces.id, armor_pieces.name, bodyslot, slots, skills
    FROM armor_pieces, json_each(armor_pieces.skills)
    WHERE json_extract(json_each.value, '$.name') = ?
''', (name,))
        
        for row in cursor.fetchall():
            id, name, bodyslot, slots, skills = row
            candidate_armor.append({
                "id":id,
                "name":name,
                "bodyslot": bodyslot,
                "slots": slots,
                "skills": skills
            })
    
    
    conn.close()
    return jsonify(candidate_armor)

@app.route("/get_decos", methods=["POST"])
def get_decos():
    data = request.get_json()
    skills = data.get("prime_skills", [])

    conn = sqlite3.connect("wilds_data.db")
    cursor = conn.cursor()

    candidate_decos = []

    for skill in skills:
        name = skill["name"]
        cursor.execute('''
    SELECT DISTINCT decos.name, decos.size, skills
    FROM decos, json_each(decos.skills)
    WHERE json_extract(json_each.value, '$.name') = ?

''', (name,))
        candidate_decos.extend(cursor.fetchall())

    conn.close()
    return jsonify(candidate_decos)

@app.route("/get_charms", methods = ["POST"])
def get_charms():
    data = request.get_json()
    skills = data.get("prime_skills", [])

    conn = sqlite3.connect("wilds_data.db")
    cursor = conn.cursor()

    candidate_charms = []

    for skill in skills:
        name = skill["name"]
        cursor.execute('''
    SELECT DISTINCT charms.name, charms.slots, skills
    FROM charms, json_each(charms.skills)
    WHERE json_extract(json_each.value, '$.name') = ?

''', (name,))
        candidate_charms.extend(cursor.fetchall())

    conn.close()
    return jsonify(candidate_charms)



if __name__ == '__main__':
    app.run(debug=True)