
const ADMIN_ACCOUNTS = [
    {
        email: "admin1@apartment.com",
        password: "admin123",
        role: "admin",
        name: "Admin One"
    },
    {
        email: "admin2@apartment.com",
        password: "admin456",
        role: "admin",
        name: "Admin Two"
    }
];

function readJsonStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

export function login(email, password) {
    const normalizedEmail = email.trim().toLowerCase();

    const admin = ADMIN_ACCOUNTS.find(
        user =>
            user.email === normalizedEmail &&
            user.password === password
    );

    if (admin) {
        const user = {
            email: admin.email,
            name: admin.name,
            role: "admin"
        };

        localStorage.setItem("currentUser", JSON.stringify(user));
        return user;
    }

    const residents = readJsonStorage("residentsAccounts", []);

    const resident = residents.find(
        user =>
            user.email === normalizedEmail &&
            user.password === password
    );

    if (resident) {
        const user = {
            email: resident.email,
            name: resident.name,
            role: "resident"
        };

        localStorage.setItem("currentUser", JSON.stringify(user));
        return user;
    }

    return null;
}

export function register(name, email, password) {
    const residents = readJsonStorage("residentsAccounts", []);
    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!trimmedName) {
        return { success: false, message: "Full name is required." };
    }

    const adminExists = ADMIN_ACCOUNTS.some(
        user => user.email === normalizedEmail
    );

    const residentExists = residents.some(
        user => user.email === normalizedEmail
    );

    if (adminExists || residentExists) {
        return { success: false, message: "Email already registered!" };
    }

    const newResident = {
        name: trimmedName,
        email: normalizedEmail,
        password,
        role: "resident"
    };

    residents.push(newResident);

    localStorage.setItem(
        "residentsAccounts",
        JSON.stringify(residents)
    );

    return { success: true };
}

export function logout() {
    localStorage.removeItem("currentUser");
}

export function getCurrentUser() {
    return readJsonStorage("currentUser", null);
}
