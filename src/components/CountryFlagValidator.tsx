import React from "react";
import type { CountryFlagValidationResult } from "../types/password";

type CountryFlagValidatorProps = {
    password: string;
    onValidationChange?: (result: CountryFlagValidationResult) => void;
};

const COUNTRIES = [
    "AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AQ", "AR", "AS", "AT", "AU", "AW", "AX", "AZ",
    "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BQ", "BR", "BS",
    "BT", "BV", "BW", "BY", "BZ", "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN",
    "CO", "CR", "CU", "CV", "CW", "CX", "CY", "CZ", "DE", "DJ", "DK", "DM", "DO", "DZ", "EC", "EE",
    "EG", "EH", "ER", "ES", "ET", "FI", "FJ", "FK", "FM", "FO", "FR", "GA", "GB", "GD", "GE", "GF",
    "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GS", "GT", "GU", "GW", "GY", "HK", "HM",
    "HN", "HR", "HT", "HU", "ID", "IE", "IL", "IM", "IN", "IO", "IQ", "IR", "IS", "IT", "JE", "JM",
    "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KY", "KZ", "LA", "LB", "LC",
    "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME", "MF", "MG", "MH", "MK",
    "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ", "NA",
    "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ", "OM", "PA", "PE", "PF", "PG",
    "PH", "PK", "PL", "PM", "PN", "PR", "PS", "PT", "PW", "PY", "QA", "RE", "RO", "RS", "RU", "RW",
    "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI", "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "SS",
    "ST", "SV", "SX", "SY", "SZ", "TC", "TD", "TF", "TG", "TH", "TJ", "TK", "TL", "TM", "TN", "TO",
    "TR", "TT", "TV", "TW", "TZ", "UA", "UG", "UM", "US", "UY", "UZ", "VA", "VC", "VE", "VG", "VI",
    "VN", "VU", "WF", "WS", "YE", "YT", "ZA", "ZM", "ZW",
] as const;

function pickRandomCountry(): string {
    return COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
}

export default function CountryFlagValidator({ password, onValidationChange }: CountryFlagValidatorProps) {
    const [selectedCountry] = React.useState<string>(() => pickRandomCountry());
    const [flagUrl, setFlagUrl] = React.useState("");
    const [flagStatus, setFlagStatus] = React.useState<"loading" | "ready" | "error">("loading");

    React.useEffect(() => {
        setFlagStatus("loading");
        setFlagUrl(`https://flagsapi.com/${selectedCountry}/flat/64.png`);
    }, [selectedCountry]);

    const isValid = React.useMemo(
        () => password.toUpperCase().includes(selectedCountry),
        [password, selectedCountry],
    );

    const result = React.useMemo<CountryFlagValidationResult>(
        () => ({
            isValid,
            selectedCountry,
            flagUrl,
            flagStatus,
        }),
        [flagStatus, flagUrl, isValid, selectedCountry],
    );

    React.useEffect(() => {
        onValidationChange?.(result);
    }, [onValidationChange, result]);

    const isPending = password.length === 0;
    const statusLabel = isPending ? "Čeká se" : isValid ? "Splněno" : "Chybí zkratka";
    const detail = isPending
        ? `Do hesla přidejte zkratku země ${selectedCountry}.`
        : isValid
            ? `Heslo obsahuje zkratku země ${selectedCountry}.`
            : `Heslo neobsahuje zkratku země ${selectedCountry}.`;
    const flagHint =
        flagStatus === "ready"
            ? "Vybraná zkratka pro aktuální kontrolu."
            : flagStatus === "error"
                ? "Vlajku se nepodařilo načíst, zkratka ale zůstává platná."
                : "Načítám vlajku z Country Flags API.";
    const state = isPending ? "neutral" : isValid ? "success" : "warning";

    return (
        <article className={`validation-panel validation-panel--${state}`}>
            <div className="d-flex justify-content-between align-items-start gap-3">
                <div>
                    <p className="section-kicker mb-2">Vlajková výzva</p>
                    <h2 className="h5 mb-1">Zkratka státu</h2>
                </div>
                <span className={`badge rounded-pill validation-badge validation-badge--${state}`}>{statusLabel}</span>
            </div>

            <div className="flag-validator-row">
                <div className="flag-validator-media">
                    {flagUrl && flagStatus !== "error" ? (
                        <img
                            className="flag-validator-image"
                            src={flagUrl}
                            alt={`Vlajka státu ${selectedCountry}`}
                            onLoad={() => setFlagStatus("ready")}
                            onError={() => setFlagStatus("error")}
                        />
                    ) : (
                        <span className="flag-validator-placeholder">...</span>
                    )}
                </div>

                <div className="flag-validator-copy">
                    <div className="flag-validator-code">{selectedCountry}</div>
                    <p className="validation-note mb-0">{flagHint}</p>
                </div>
            </div>

            <p className="validation-copy mb-0">{detail}</p>
            <p className="validation-note mb-0">
                Porovnání nerozlišuje velikost písmen, takže stačí zkratku vložit kamkoliv do hesla.
            </p>
        </article>
    );
}
