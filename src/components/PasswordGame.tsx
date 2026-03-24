import React from "react";
import PasswordInput from "./PasswordInput";
import PasswordStrength from "./PasswordStrength";
import CharacterSequenceValidator from "./CharacterSequenceValidator";
import CountryFlagValidator from "./CountryFlagValidator";
import PasswordTimeValidator from "./PasswordTimeValidator";
import type { PasswordData, PasswordStrengthResult } from "../types/password";
import { evaluatePassword } from "../utils/passwordStrength";

const SABOTAGE_INTERVAL_MS = 10000;
const SABOTAGE_EMOJI = "\u{1F61C}";

function sabotagePasswordData(previous: PasswordData): PasswordData {
    const action = Math.random() < 0.5 ? "add" : "remove";
    const now = Date.now();

    if (action === "add") {
        const nextValue = previous.value + SABOTAGE_EMOJI;
        return {
            value: nextValue,
            createdAt: previous.createdAt ?? now,
            updatedAt: now,
        };
    }

    const characters = Array.from(previous.value);
    if (characters.length === 0) {
        return previous;
    }

    const indexToRemove = Math.floor(Math.random() * characters.length);
    characters.splice(indexToRemove, 1);
    const nextValue = characters.join("");

    if (!nextValue) {
        return {
            value: "",
            createdAt: null,
            updatedAt: null,
        };
    }

    return {
        value: nextValue,
        createdAt: previous.createdAt ?? now,
        updatedAt: now,
    };
}

export default function PasswordGame() {
    const [passwordData, setPasswordData] = React.useState<PasswordData>({
        value: "",
        createdAt: null,
        updatedAt: null,
    });
    const [passwordStrength, setPasswordStrength] = React.useState<PasswordStrengthResult>(() => evaluatePassword(""));

    const handlePasswordChange = React.useCallback((nextPassword: string) => {
        const now = Date.now();

        setPasswordData((prev) => {
            if (!nextPassword) {
                return { value: "", createdAt: null, updatedAt: null };
            }

            return {
                value: nextPassword,
                createdAt: prev.createdAt ?? now,
                updatedAt: now,
            };
        });
    }, []);

    React.useEffect(() => {
        const strength = evaluatePassword(passwordData.value);
        setPasswordStrength(strength);
    }, [passwordData.value]);

    React.useEffect(() => {
        document.title = `Síla hesla: ${passwordStrength.label}`;
    }, [passwordStrength.label]);

    React.useEffect(() => {
        const sabotageInterval = window.setInterval(() => {
            setPasswordData((previous) => sabotagePasswordData(previous));
        }, SABOTAGE_INTERVAL_MS);

        return () => window.clearInterval(sabotageInterval);
    }, []);

    return (
        <div className="app-shell">
            <main className="container py-4 py-lg-5">
                <div className="app-layout mx-auto">
                    <header className="workspace-intro">
                        <h1 className="display-6 mb-3">Zjistěte, jak silné je vaše heslo</h1>
                        <p className="hero-copy mb-0">
                            Heslo se vyhodnocuje průběžně podle délky, složení znaků a doplňkových pravidel, abyste
                            hned viděli, co splňujete a co je ještě potřeba doplnit.
                        </p>
                    </header>

                    <div className="workspace-stack">
                        <PasswordInput password={passwordData.value} onPasswordChange={handlePasswordChange} />

                        <PasswordStrength passwordStrength={passwordStrength} />

                        <div className="validator-stack">
                            <CharacterSequenceValidator data={passwordData} />
                            <PasswordTimeValidator data={passwordData} windowMs={5000} />
                            <CountryFlagValidator password={passwordData.value} />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
