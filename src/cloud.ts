type Snapshot = Record<string, string>;
const allowed = (key: string) => /^devlab-(profile|progress|code-(free|[0-9]+)|sql-progress|sql-code-(free|[0-9]+)|language)$/.test(key);
const baselineKey = 'devlab-cloud-baseline';
const backupKey = 'devlab-cloud-local-backup';
const isProgress = (key: string) => key === 'devlab-progress' || key === 'devlab-sql-progress';

function clean(data: unknown): Snapshot {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
    return Object.fromEntries(Object.entries(data).filter((entry): entry is [string, string] => allowed(entry[0]) && typeof entry[1] === 'string').sort(([a],[b]) => a.localeCompare(b)));
}
function snapshot(): Snapshot {
    return clean(Object.fromEntries(Object.keys(localStorage).filter(allowed).map(key => [key, localStorage.getItem(key) ?? ''])));
}
function canonical(data: Snapshot): string {
    return JSON.stringify(clean(data));
}
function baseline(): Snapshot {
    try { return clean(JSON.parse(localStorage.getItem(baselineKey) || '{}')); } catch { return {}; }
}
function remember(data: Snapshot) {
    localStorage.setItem(baselineKey, canonical(data));
}
function progressMap(value?: string): Snapshot {
    try {
        const data = JSON.parse(value || '{}');
        if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
        return Object.fromEntries(Object.entries(data).filter((entry): entry is [string, string] => /^\d+$/.test(entry[0]) && typeof entry[1] === 'string'));
    } catch { return {}; }
}
function merge(local: Snapshot, remote: Snapshot, previous: Snapshot, preferLocal = false) {
    const merged: Snapshot = {};
    const conflicts: string[] = [];
    for (const key of new Set([...Object.keys(local), ...Object.keys(remote)])) {
        const l = local[key], r = remote[key], b = previous[key];
        if (l === undefined) { merged[key] = r; continue; }
        if (r === undefined || l === r) { merged[key] = l; continue; }
        if (isProgress(key)) {
            const localProgress = progressMap(l), remoteProgress = progressMap(r), baseProgress = progressMap(b);
            const result = {...remoteProgress};
            for (const [id, value] of Object.entries(localProgress)) {
                if (!(id in remoteProgress) || remoteProgress[id] === baseProgress[id] || (preferLocal && value !== baseProgress[id])) result[id] = value;
            }
            merged[key] = JSON.stringify(result);
            continue;
        }
        if (key === 'devlab-language') { merged[key] = l; continue; }
        if (l === b) { merged[key] = r; continue; }
        if (r === b) { merged[key] = l; continue; }
        conflicts.push(key);
        merged[key] = preferLocal ? l : r;
    }
    return {data: clean(merged), conflicts};
}

let key = sessionStorage.getItem('devlab-access') || '';
let ready = false;
let busy = false;

async function request(method: 'GET'|'PUT', data?: Snapshot) {
    const response = await fetch('/api/progress', {
        method, cache: 'no-store',
        headers: {Authorization: 'Bearer '+key, 'Content-Type': 'application/json'},
        ...(data ? {body: canonical(data)} : {})
    });
    if (!response.ok) throw new Error('HTTP '+response.status);
    return response.json();
}
function status(text: string) {
    const button = document.getElementById('cloud-status');
    if (button) button.textContent = text;
}
async function connect() {
    if (!key || busy) return;
    busy = true;
    ready = false;
    status('Synchronisation…');
    try {
        const remote = clean(await request('GET'));
        const local = snapshot();
        const previous = baseline();
        let result = merge(local, remote, previous);
        if (result.conflicts.length) {
            localStorage.setItem(backupKey, canonical(local));
            const useLocal = confirm('Des codes ou réglages diffèrent entre cet appareil et le cloud. OK : conserver les versions locales. Annuler : conserver les versions cloud. Les exercices terminés dans les deux espaces restent fusionnés.');
            if (useLocal) result = merge(local, remote, previous, true);
        }
        if (canonical(result.data) !== canonical(remote)) await request('PUT', result.data);
        // Preserve edits made during the network request rather than overwriting them.
        const current = snapshot();
        for (const [name, value] of Object.entries(result.data)) {
            if (current[name] === local[name]) localStorage.setItem(name, value);
        }
        remember(result.data);
        ready = true;
        status('Cloud connecté');
        if (canonical(snapshot()) !== canonical(local)) location.reload();
    } catch (error) {
        const message = String(error);
        if (message.includes('HTTP 401')) { key = ''; sessionStorage.removeItem('devlab-access'); }
        status(message.includes('HTTP 401') ? 'Cloud : clé incorrecte' : 'Cloud : connexion impossible');
    } finally { busy = false; }
}
async function save() {
    if (!ready || busy) return;
    const local = snapshot();
    const previous = baseline();
    if (canonical(local) === canonical(previous)) return;
    busy = true;
    try {
        const remote = clean(await request('GET'));
        const result = merge(local, remote, previous);
        if (result.conflicts.length) {
            ready = false;
            status('Cloud : conflit à résoudre');
            return;
        }
        if (canonical(result.data) !== canonical(remote)) await request('PUT', result.data);
        // The baseline describes the local version, not unseen changes from other devices.
        remember(local);
        status('Sauvegardé en ligne');
    } catch { status('Cloud : sauvegarde en attente'); }
    finally { busy = false; }
}
function mount() {
    const button = document.createElement('button');
    button.id = 'cloud-status';
    button.textContent = 'Connecter le cloud';
    button.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:1000;padding:8px 14px;border:1px solid #52525b;border-radius:8px;background:#18181b;color:#eee;cursor:pointer';
    button.onclick = () => {
        if (busy) return;
        if (key) { if (ready) void save(); else void connect(); return; }
        const value = prompt('Clé personnelle DevLab');
        if (value) { key = value; sessionStorage.setItem('devlab-access', value); void connect(); }
    };
    document.body.appendChild(button);
    if (key) void connect();
    setInterval(save, 60000);
    window.addEventListener('online', save);
}
if (document.readyState === 'complete') mount();
else window.addEventListener('load', mount);
export {};
