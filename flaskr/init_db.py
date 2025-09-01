import json
import sqlite3

def init_db():

    with open('static/data/armor_pieces.json') as f:
        armor_data = json.load(f)

    #load static armor data
    conn = sqlite3.connect('wilds_data.db')
    cursor = conn.cursor()

    cursor.execute('''
    CREATE TABLE IF NOT EXISTS armor_pieces (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        bodyslot TEXT NOT NULL,
        defense INTEGER DEFAULT 0,
        fire_res INTEGER DEFAULT 0,
        water_res INTEGER DEFAULT 0,
        thunder_res INTEGER DEFAULT 0,
        ice_res INTEGER DEFAULT 0,
        dragon_res INTEGER DEFAULT 0,
        slots TEXT DEFAULT '[0,0,0]',
        skills TEXT DEFAULT '[]'
        )
    ''')

    for item in armor_data:
        cursor.execute('''
            INSERT OR REPLACE INTO armor_pieces
            (name, bodyslot, defense, fire_res, water_res, thunder_res, ice_res, dragon_res, slots, skills)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            item["name"],
            item["bodyslot"],
            item["defense"],
            item["resistances"]["fire"],
            item["resistances"]["water"],
            item["resistances"]["thunder"],
            item["resistances"]["ice"],
            item["resistances"]["dragon"],
            json.dumps(item["slots"]),
            json.dumps(item["skills"])
    ))
        
    conn.commit()
    conn.close()
    f.close()

    #load static charm data

    with open('static/data/charms.json') as f:
        charm_data = json.load(f)

    conn = sqlite3.connect('wilds_data.db')
    cursor = conn.cursor()

    cursor.execute('''
    CREATE TABLE IF NOT EXISTS charms (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        slots TEXT DEFAULT '[0,0,0]',
        skills TEXT DEFAULT '[]'
        )
    ''')
    
    for item in charm_data:
        cursor.execute('''
            INSERT OR REPLACE INTO charms
            (name, slots, skills)
            VALUES (?, ?, ?)
        ''', (
            item["name"],
            json.dumps(item["slots"]),
            json.dumps(item["skills"])
        ))

    conn.commit()
    conn.close()
    f.close()

    #load static deco data

    with open('static/data/decos.json') as f:
        deco_data = json.load(f)

    conn = sqlite3.connect('wilds_data.db')
    cursor = conn.cursor()

    cursor.execute('''
    CREATE TABLE IF NOT EXISTS decos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        size INTEGER DEFAULT 0,
        skills TEXT DEFAULT '[]'
        )
    ''')

    for item in deco_data:
        cursor.execute('''
            INSERT OR REPLACE INTO decos  
            (name, size, skills)
            VALUES (?, ?, ?)
        ''', (
            item["name"],
            item["size"],
            json.dumps(item["skills"])
        ))

    conn.commit()
    conn.close()
    f.close()

