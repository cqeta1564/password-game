import React from "react";
import type { CharacterSequenceValidationResult, PasswordData } from "../types/password";

type CharacterSequenceValidatorProps = {
    data: PasswordData;
    onValidationChange?: (result: CharacterSequenceValidationResult) => void;
};

type CharType = "lower" | "upper" | "number" | "special" | "other";

const REQUIRED_SEQUENCE_LENGTH = 4;
const REQUIRED_TYPES: CharType[] = ["lower", "upper", "number", "special"];

const getCharType = (char: string): CharType => {
    if (/[a-z]/.test(char)) return "lower";
    if (/[A-Z]/.test(char)) return "upper";
    if (/\d/.test(char)) return "number";
    if (/[!@#$%^&*]/.test(char)) return "special";
    return "other";
};

const analyzeSequence = (password: string): CharacterSequenceValidationResult => {
    if (password.length < REQUIRED_SEQUENCE_LENGTH) {
        return { isValid: false, sequencesFound: 0, sequenceLength: REQUIRED_SEQUENCE_LENGTH };
    }

    let sequencesFound = 0;

    for (let i = 0; i <= password.length - REQUIRED_SEQUENCE_LENGTH; i += 1) {
        const types = new Set<CharType>();
        let windowValid = true;

        for (let j = 0; j < REQUIRED_SEQUENCE_LENGTH; j += 1) {
            const type = getCharType(password[i + j]);
            if (!REQUIRED_TYPES.includes(type)) {
                windowValid = false;
                break;
            }
            types.add(type);
        }

        if (windowValid && types.size === REQUIRED_TYPES.length) {
            sequencesFound += 1;
        }
    }

    return {
        isValid: sequencesFound > 0,
        sequencesFound,
        sequenceLength: REQUIRED_SEQUENCE_LENGTH,
    };
};

export default function CharacterSequenceValidator({ data, onValidationChange }: CharacterSequenceValidatorProps) {
    const result = React.useMemo(() => analyzeSequence(data.value), [data.value]);

    React.useEffect(() => {
        onValidationChange?.(result);
    }, [onValidationChange, result]);

    const isPending = data.value.length === 0;
    const statusLabel = isPending ? "Čeká se" : result.isValid ? "Splněno" : "Nesplněno";
    const detail =
        isPending
            ? "Začněte psát heslo."
            : result.sequencesFound > 0
                ? `Nalezeno sekvencí: ${result.sequencesFound}`
                : "Žádná validní sekvence nenalezena.";
    const state = isPending ? "neutral" : result.isValid ? "success" : "warning";

    return (
        <article className={`validation-panel validation-panel--${state}`}>
            <div className="d-flex justify-content-between align-items-start gap-3">
                <div>
                    <p className="section-kicker mb-2">Rozšířená kontrola</p>
                    <h2 className="h5 mb-1">Sekvence typu znaku</h2>
                </div>
                <span className={`badge rounded-pill validation-badge validation-badge--${state}`}>{statusLabel}</span>
            </div>

            <p className="validation-copy mb-0">{detail}</p>
            <p className="validation-note mb-0">
                Požadovaná sekvence: {result.sequenceLength} znaky (malé, velké, číslo, speciál).
            </p>
        </article>
    );
}
