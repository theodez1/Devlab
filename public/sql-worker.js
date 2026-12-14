const base = 'https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/';
importScripts(base + 'sql-wasm.js');
let engine;
const baseProbes = [
    'SELECT * FROM customers ORDER BY id',
    'SELECT * FROM products ORDER BY id',
    'SELECT * FROM orders ORDER BY id',
    'SELECT * FROM order_items ORDER BY order_id, product_id',
    "SELECT type, name, tbl_name FROM sqlite_master WHERE name NOT LIKE 'sqlite_%' ORDER BY type, name",
    'PRAGMA foreign_keys',
    'PRAGMA foreign_key_check',
    'PRAGMA table_info(customers)',
    'PRAGMA table_info(products)',
    'PRAGMA table_info(orders)',
    'PRAGMA table_info(order_items)'
];
function query(db, sql) {
    const results = [];
    for (const statement of db.iterateStatements(sql)) {
        const columns = statement.getColumnNames();
        const values = [];
        while (statement.step()) {
            if (columns.length) values.push(statement.get());
            if (values.length > 10000) throw new Error('Résultat trop volumineux (10 000 lignes maximum).');
        }
        if (columns.length) results.push({columns, values});
    }
    return results;
}
function normalize(result, ordered) {
    return result.map(table => {
        const rows = table.values.map(row => JSON.stringify(row));
        if (!ordered) rows.sort();
        return {width: table.columns.length, rows};
    });
}
function execute(SQL, fixture, sql, options) {
    const db = new SQL.Database();
    try {
        db.run('PRAGMA foreign_keys = ON;');
        db.run(fixture);
        if (options.readonly) db.run('PRAGMA query_only = ON;');
        const tables = query(db, sql);
        let state = null;
        if (options.probes) {
            db.run('BEGIN; ROLLBACK;');
            state = [...baseProbes, ...options.probes].map(probe => normalize(query(db, probe), true));
            const checks = [];
            for (const check of options.constraints || []) {
                if (check.skipEmpty && !db.exec('SELECT 1 FROM customers LIMIT 1').length) continue;
                let success = true;
                try { db.run(check.sql); } catch { success = false; }
                checks.push(success === check.ok);
            }
            if (checks.some(ok => !ok)) throw new Error('Une contrainte de la table ne se comporte pas comme demandé.');
        }
        return {tables, state};
    } finally { db.close(); }
}
self.onmessage = async ({data}) => {
    try {
        engine ||= initSqlJs({locateFile: filename => base + filename});
        const SQL = await engine;
        const options = {readonly: !!data.reference && !data.probes, probes: data.reference ? data.probes : undefined, constraints: data.constraints};
        const tests = [];
        let tables = [];
        if (data.reference) {
            for (const [index, fixture] of data.fixtures.entries()) {
                const expression = ['Jeu de données principal','Autres valeurs et cas limites','Tables vides','Jeu de données combiné'][index] || 'Jeu de données '+(index+1);
                try {
                    const actual = execute(SQL, fixture, data.code, options);
                    if (index === 0) tables = actual.tables;
                    const expected = execute(SQL, fixture, data.reference, options);
                    const sameOutput = JSON.stringify(normalize(actual.tables, data.ordered)) === JSON.stringify(normalize(expected.tables, data.ordered));
                    const sameState = JSON.stringify(actual.state) === JSON.stringify(expected.state);
                    const ok = sameOutput && sameState;
                    tests.push({index:index+1,ok,expression,diagnostic:ok?undefined:{type:'Résultat différent',message:!sameState?'Vérifie les données finales, les contraintes et les éventuelles modifications non demandées.':'Vérifie les lignes, les valeurs, le nombre de colonnes et, si demandé, leur ordre.'}});
                } catch (error) {
                    tests.push({index:index+1,ok:false,expression,diagnostic:{type:'Erreur SQL',message:String(error.message || error)}});
                }
            }
        } else {
            tables = execute(SQL, data.fixtures[0], data.code, {}).tables;
        }
        self.postMessage({ok:tests.every(t=>t.ok),tables,tests,output:tables.length?'Requête exécutée.':'Instructions exécutées. Aucun tableau de résultat.'});
    } catch (error) {
        self.postMessage({ok:false,diagnostic:{type:'Erreur SQL',message:String(error.message || error)},tests:[],tables:[]});
    }
};