const base = 'https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/';
importScripts(base + 'sql-wasm.js');
let engine;
function execute(SQL, fixture, query, readonly) {
    const db = new SQL.Database();
    try {
        db.run(fixture);
        if (readonly) db.run('PRAGMA query_only = ON;');
        return db.exec(query);
    } finally { db.close(); }
}
function normalize(result, ordered) {
    if (result.length > 1) return null;
    const table = result[0];
    if (!table || !table.values.length) return {width: 0, rows: []};
    const rows = table.values.map(row => JSON.stringify(row));
    if (!ordered) rows.sort();
    return {width: table.columns.length, rows};
}
self.onmessage = async ({data}) => {
    try {
        engine ||= initSqlJs({locateFile: filename => base + filename});
        const SQL = await engine;
        const tables = execute(SQL, data.fixtures[0], data.code, !!data.reference);
        const tests = [];
        if (data.reference) {
            for (const [index, fixture] of data.fixtures.entries()) {
                try {
                    const actual = index === 0 ? tables : execute(SQL, fixture, data.code, true);
                    const expected = execute(SQL, fixture, data.reference, true);
                    const a = normalize(actual, data.ordered);
                    const b = normalize(expected, data.ordered);
                    const ok = a !== null && JSON.stringify(a) === JSON.stringify(b);
                    tests.push({index:index+1,ok,expression:['Jeu de données principal','Autres valeurs et cas limites','Tables vides','Jeu de données combiné'][index],diagnostic:ok?undefined:{type:'Résultat différent',message:'Vérifie les lignes, les valeurs, le nombre de colonnes et, si demandé, leur ordre.'}});
                } catch (error) {
                    tests.push({index:index+1,ok:false,expression:'Jeu de données '+(index+1),diagnostic:{type:'Erreur SQL',message:String(error.message || error)}});
                }
            }
        }
        self.postMessage({ok:tests.every(t=>t.ok),tables,tests,output:tables.length?'Requête exécutée.':'Requête exécutée, aucune ligne retournée.'});
    } catch (error) {
        self.postMessage({ok:false,diagnostic:{type:'Erreur SQL',message:String(error.message || error)},tests:[],tables:[]});
    }
};