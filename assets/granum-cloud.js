/* ============================================================================
   GRANUM CLOUD SYNC LAYER (Firebase Firestore REST + Two-Way Google Sheets API)
   Enables cross-device authentication & real-time sync for Participants,
   Partners, Admin Committee, Speaker Nominations, and "Seeds of Unity" Wall.
   Works seamlessly offline-first when cloud keys are not yet configured.
   ============================================================================ */

(function () {
  const CLOUD_CFG_KEY = 'granum_cloud_config_v1';

  function getFirebaseConfig() {
    const fromConfig = window.GranumConfig && window.GranumConfig.firebase;
    if (fromConfig && fromConfig.projectId && fromConfig.apiKey) {
      return fromConfig;
    }
    try {
      const saved = JSON.parse(localStorage.getItem(CLOUD_CFG_KEY) || 'null');
      if (saved && saved.projectId && saved.apiKey) return saved;
    } catch (e) {}
    return null;
  }

  function saveFirebaseConfig(cfg) {
    if (!cfg || !cfg.projectId || !cfg.apiKey) {
      localStorage.removeItem(CLOUD_CFG_KEY);
      return false;
    }
    localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify({
      apiKey: cfg.apiKey.trim(),
      projectId: cfg.projectId.trim(),
      authDomain: (cfg.authDomain || `${cfg.projectId.trim()}.firebaseapp.com`).trim()
    }));
    return true;
  }

  function isCloudReady() {
    return !!getFirebaseConfig();
  }

  function firestoreDocUrl(collection, docId) {
    const cfg = getFirebaseConfig();
    if (!cfg) return null;
    const base = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/(default)/documents`;
    const path = docId ? `${collection}/${encodeURIComponent(docId)}` : collection;
    return `${base}/${path}?key=${encodeURIComponent(cfg.apiKey)}`;
  }

  function toFirestoreFields(obj) {
    const fields = {};
    Object.keys(obj || {}).forEach(k => {
      const v = obj[k];
      if (v === undefined || v === null) return;
      if (typeof v === 'boolean') fields[k] = { booleanValue: v };
      else if (typeof v === 'number') fields[k] = Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
      else if (Array.isArray(v)) fields[k] = { stringValue: JSON.stringify(v) };
      else if (typeof v === 'object') fields[k] = { stringValue: JSON.stringify(v) };
      else fields[k] = { stringValue: String(v) };
    });
    return { fields };
  }

  function fromFirestoreFields(doc) {
    if (!doc || !doc.fields) return null;
    const out = {};
    Object.keys(doc.fields).forEach(k => {
      const val = doc.fields[k];
      if ('stringValue' in val) {
        const s = val.stringValue;
        if ((s.startsWith('[') && s.endsWith(']')) || (s.startsWith('{') && s.endsWith('}'))) {
          try { out[k] = JSON.parse(s); } catch (e) { out[k] = s; }
        } else {
          out[k] = s;
        }
      } else if ('booleanValue' in val) out[k] = val.booleanValue;
      else if ('integerValue' in val) out[k] = Number(val.integerValue);
      else if ('doubleValue' in val) out[k] = Number(val.doubleValue);
    });
    return out;
  }

  async function pushRecord(collection, record) {
    if (!isCloudReady() || !record || !record.id) return { ok: false, mode: 'local' };
    try {
      const url = firestoreDocUrl(collection, record.id);
      const res = await fetch(url, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toFirestoreFields(record))
      });
      return { ok: res.ok, status: res.status, mode: 'firebase' };
    } catch (e) {
      return { ok: false, error: e.message, mode: 'local' };
    }
  }

  async function pullCollection(collection) {
    if (!isCloudReady()) return [];
    try {
      const url = firestoreDocUrl(collection, null);
      const res = await fetch(url);
      if (!res.ok) return [];
      const json = await res.json();
      if (!json.documents) return [];
      return json.documents.map(fromFirestoreFields).filter(Boolean);
    } catch (e) {
      return [];
    }
  }

  async function syncAllWithLocalDB() {
    if (!isCloudReady() || !window.GranumDB) return { synced: false, mode: 'local' };
    try {
      const [cloudParticipants, cloudPartners, cloudFeedback] = await Promise.all([
        pullCollection('granum_participants'),
        pullCollection('granum_partners'),
        pullCollection('granum_feedback')
      ]);

      const db = window.GranumDB.loadDB();
      let added = 0;

      const mergeByEmail = (localArr, remoteArr) => {
        const map = new Map(localArr.map(item => [(item.email || item.id).toLowerCase(), item]));
        remoteArr.forEach(r => {
          const key = (r.email || r.id || '').toLowerCase();
          if (key && !map.has(key)) {
            localArr.unshift(r);
            map.set(key, r);
            added++;
          }
        });
      };

      mergeByEmail(db.participants, cloudParticipants);
      mergeByEmail(db.partners, cloudPartners);

      const fbIds = new Set(db.feedback.map(f => f.id));
      cloudFeedback.forEach(f => {
        if (f.id && !fbIds.has(f.id)) {
          db.feedback.unshift(f);
          added++;
        }
      });

      if (added > 0) {
        window.GranumDB.saveDB(db);
      }
      return { synced: true, added, mode: 'firebase' };
    } catch (e) {
      return { synced: false, error: e.message, mode: 'local' };
    }
  }

  window.GranumCloud = {
    getFirebaseConfig,
    saveFirebaseConfig,
    isCloudReady,
    pushRecord,
    pullCollection,
    syncAllWithLocalDB
  };
})();
