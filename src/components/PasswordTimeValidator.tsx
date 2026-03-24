import React from "react";
import type { PasswordData, PasswordTimeValidationResult } from "../types/password";

type PasswordTimeValidatorProps = {
    data: PasswordData;
    windowMs?: number;
    onValidationChange?: (result: PasswordTimeValidationResult) => void;
};

const analyzeTiming = (data: PasswordData, windowMs: number): PasswordTimeValidationResult => {
    if (!data.value || data.createdAt === null || data.updatedAt === null) {
        return { isValid: false, elapsedMs: null, minElapsedMs: windowMs };
    }

    const elapsedMs = Math.max(0, data.updatedAt - data.createdAt);
    return { isValid: elapsedMs >= windowMs, elapsedMs, minElapsedMs: windowMs };
};

export default function PasswordTimeValidator({
    data,
    windowMs = 5000,
    onValidationChange,
}: PasswordTimeValidatorProps) {
    const result = React.useMemo(() => analyzeTiming(data, windowMs), [data.value, data.createdAt, data.updatedAt, windowMs]);

    React.useEffect(() => {
        onValidationChange?.(result);
    }, [onValidationChange, result]);

    const isPending = result.elapsedMs === null;
    const statusLabel = isPending ? "Čeká se" : result.isValid ? "Splněno" : "Příliš rychle";
    const elapsedSeconds = result.elapsedMs === null ? null : (result.elapsedMs / 1000).toFixed(1);
    const detail = isPending ? "Začněte psát heslo." : `Čas zadání: ${elapsedSeconds} s`;
    const state = isPending ? "neutral" : result.isValid ? "success" : "warning";

    return (
        <article className={`validation-panel validation-panel--${state}`}>
            <div className="d-flex justify-content-between align-items-start gap-3">
                <div>
                    <p className="section-kicker mb-2">Rozšířená kontrola</p>
                    <h2 className="h5 mb-1">Časová validace</h2>
                </div>
                <span className={`badge rounded-pill validation-badge validation-badge--${state}`}>{statusLabel}</span>
            </div>

            <p className="validation-copy mb-0">{detail}</p>
            <p className="validation-note mb-0">Minimální čas: {(result.minElapsedMs / 1000).toFixed(0)} s.</p>
        </article>
    );
}
