import { supabase } from "./supabase";

const STORAGE_KEYS = {
    residents: "apartmenthub_residents",
    maintenance_requests: "apartmenthub_maintenance_requests",
    notices: "apartmenthub_notices",
    facility_bookings: "apartmenthub_facility_bookings"
};

function readLocalTable(table) {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS[table]);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function writeLocalTable(table, rows) {
    localStorage.setItem(STORAGE_KEYS[table], JSON.stringify(rows));
}

function isFallbackError(error) {
    if (!error) return false;
    const msg = (error.message || "").toLowerCase();
    return (
        error.code === "42501" ||
        error.code === "42P01" ||
        error.code === "PGRST205" ||
        msg.includes("schema cache") ||
        msg.includes("permission denied") ||
        msg.includes("row-level security") ||
        msg.includes("fetch failed") ||
        msg.includes("failed to fetch") ||
        msg.includes("network")
    );
}

export async function fetchAllData() {
    try {
        const [r, m, n, f] = await Promise.all([
            supabase.from("residents").select("*").order("id", { ascending: false }),
            supabase.from("maintenance_requests").select("*").order("id", { ascending: false }),
            supabase.from("notices").select("*").order("id", { ascending: false }),
            supabase.from("facility_bookings").select("*").order("id", { ascending: false })
        ]);

        const errors = [r.error, m.error, n.error, f.error].filter(Boolean);

        if (errors.length === 0) {
            return {
                mode: "supabase",
                residents: r.data || [],
                requests: m.data || [],
                notices: n.data || [],
                bookings: f.data || [],
                notice: null
            };
        }

        if (errors.every(isFallbackError)) {
            return {
                mode: "local",
                residents: readLocalTable("residents"),
                requests: readLocalTable("maintenance_requests"),
                notices: readLocalTable("notices"),
                bookings: readLocalTable("facility_bookings"),
                notice: errors[0].message
            };
        }

        return {
            mode: "error",
            residents: r.data || readLocalTable("residents"),
            requests: m.data || readLocalTable("maintenance_requests"),
            notices: n.data || readLocalTable("notices"),
            bookings: f.data || readLocalTable("facility_bookings"),
            notice: errors[0].message
        };
    } catch (err) {
        return {
            mode: "local",
            residents: readLocalTable("residents"),
            requests: readLocalTable("maintenance_requests"),
            notices: readLocalTable("notices"),
            bookings: readLocalTable("facility_bookings"),
            notice: err?.message || "Network unavailable"
        };
    }
}

export async function insertRecord(table, payload) {
    try {
        const { error } = await supabase.from(table).insert([payload]);

        if (!error) {
            return { error: null, mode: "supabase" };
        }

        if (!isFallbackError(error)) {
            return { error: error.message, mode: "supabase" };
        }
    } catch {
        // Fall through to local storage when offline
    }

    const existing = readLocalTable(table);
    const nextId = existing.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
    const record = {
        id: nextId,
        created_at: new Date().toISOString(),
        ...payload
    };

    writeLocalTable(table, [record, ...existing]);
    return { error: null, mode: "local" };
}

export async function updateRecord(table, id, updates) {
    try {
        const { error } = await supabase.from(table).update(updates).eq("id", id);

        if (!error) {
            return { error: null, mode: "supabase" };
        }

        if (!isFallbackError(error)) {
            return { error: error.message, mode: "supabase" };
        }
    } catch {
        // Fall through to local storage when offline
    }

    const existing = readLocalTable(table);
    const updated = existing.map(item =>
        item.id === id ? { ...item, ...updates } : item
    );
    writeLocalTable(table, updated);
    return { error: null, mode: "local" };
}
