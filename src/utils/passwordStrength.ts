import type { PasswordChecks, PasswordStrengthResult } from "../types/password";

export function evaluatePassword(password: string): PasswordStrengthResult {
    const checks: PasswordChecks = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        number: /\d/.test(password),
        special: /[!@#$%^&*]/.test(password),
    };

    const score = Object.values(checks).reduce((acc, ok) => acc + (ok ? 1 : 0), 0);
    const percent = Math.round((Math.min(score, 4) / 4) * 100);

    if (!password) {
        return {
            checks,
            score: 0,
            percent: 0,
            label: "Čeká na vstup",
            hint: "Začněte psát heslo a indikátor okamžitě ukáže, kolik pravidel už plníte.",
            level: "idle",
        };
    }

    if (score <= 1) {
        return {
            checks,
            score,
            percent,
            label: "Slabé",
            hint: "Přidejte délku a kombinujte velká písmena, čísla a speciální znaky.",
            level: "weak",
        };
    }

    if (score <= 3) {
        return {
            checks,
            score,
            percent,
            label: "Střední",
            hint: "Jste na dobré cestě. Zkuste doplnit zbývající kritéria.",
            level: "medium",
        };
    }

    return {
        checks,
        score,
        percent,
        label: "Silné",
        hint: "Super. Heslo splňuje všechna základní kritéria.",
        level: "strong",
    };
}
