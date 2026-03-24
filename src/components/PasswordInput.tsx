import React from "react";

type PasswordInputProps = {
    password: string;
    onPasswordChange: (nextPassword: string) => void;
};

export default function PasswordInput({ password, onPasswordChange }: PasswordInputProps) {
    const [visible, setVisible] = React.useState(false);

    return (
        <section className="password-input-panel">
            <div>
                <div>
                    <label className="form-label fw-semibold mb-1" htmlFor="password">
                        Heslo
                    </label>
                    <p className="input-caption mb-0">
                        Sledujte, jak se vzhled tlačítka i indikátoru mění podle sdílené proměnné
                        <code className="ms-1">--primary-color</code>.
                    </p>
                </div>
            </div>

            <div className="input-group input-group-lg mt-3">
                <input
                    id="password"
                    type={visible ? "text" : "password"}
                    value={password}
                    onChange={(e) => onPasswordChange(e.target.value)}
                    className="form-control password-control shadow-none"
                    placeholder="Zadejte heslo..."
                    autoComplete="new-password"
                />

                <button
                    type="button"
                    onClick={() => setVisible((v) => !v)}
                    aria-pressed={visible}
                    className="btn btn-primary password-toggle"
                >
                    {visible ? "Skrýt" : "Zobrazit"}
                </button>
            </div>
        </section>
    );
}
