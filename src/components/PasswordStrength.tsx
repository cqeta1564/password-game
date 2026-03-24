import type { PasswordStrengthResult } from "../types/password";

type PasswordStrengthProps = {
    passwordStrength: PasswordStrengthResult;
};

export default function PasswordStrength({ passwordStrength }: PasswordStrengthProps) {
    const { checks, percent, label, hint, level } = passwordStrength;

    const criteria = [
        { key: "length", label: "Minimálně 8 znaků", ok: checks.length },
        { key: "uppercase", label: "Alespoň 1 velké písmeno (A-Z)", ok: checks.uppercase },
        { key: "number", label: "Alespoň 1 číslo (0-9)", ok: checks.number },
        { key: "special", label: "Alespoň 1 speciální znak (!@#$%^&*)", ok: checks.special },
    ];

    return (
        <article className="strength-card">
            <div className="d-flex justify-content-between align-items-start gap-3">
                <div>
                    <p className="section-kicker mb-2">Okamžité hodnocení</p>
                    <h2 className="h5 mb-1">Síla hesla</h2>
                </div>

                <span className={`badge rounded-pill strength-badge strength-badge--${level}`}>{label}</span>
            </div>

            <p className="strength-hint mb-0">{hint}</p>

            <div className="d-flex justify-content-between small text-body-secondary">
                <span>Pokrytí pravidel</span>
                <span>{percent}%</span>
            </div>

            <div
                className={`progress strength-progress strength-progress--${level}`}
                role="progressbar"
                aria-label="Indikátor síly hesla"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
            >
                <div className="progress-bar" style={{ width: `${percent}%` }} />
            </div>

            <ul className="list-group list-group-flush strength-list">
                {criteria.map((criterion) => (
                    <li
                        key={criterion.key}
                        className={`list-group-item criteria-item${criterion.ok ? " is-met" : ""}`}
                    >
                        <span className={`criteria-icon${criterion.ok ? " is-met" : ""}`} aria-hidden="true">
                            {criterion.ok ? "OK" : ".."}
                        </span>
                        <span>{criterion.label}</span>
                    </li>
                ))}
            </ul>
        </article>
    );
}
