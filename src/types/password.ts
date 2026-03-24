export type PasswordData = {
    value: string;
    createdAt: number | null;
    updatedAt: number | null;
};

export type PasswordChecks = {
    length: boolean;
    uppercase: boolean;
    number: boolean;
    special: boolean;
};

export type PasswordStrengthLevel = "idle" | "weak" | "medium" | "strong";

export type PasswordStrengthResult = {
    checks: PasswordChecks;
    score: number;
    percent: number;
    label: string;
    hint: string;
    level: PasswordStrengthLevel;
};

export type CharacterSequenceValidationResult = {
    isValid: boolean;
    sequencesFound: number;
    sequenceLength: number;
};

export type PasswordTimeValidationResult = {
    isValid: boolean;
    elapsedMs: number | null;
    minElapsedMs: number;
};

export type CountryFlagValidationResult = {
    isValid: boolean;
    selectedCountry: string;
    flagUrl: string;
    flagStatus: "loading" | "ready" | "error";
};
