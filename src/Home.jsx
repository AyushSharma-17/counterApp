import { useState, useId } from "react";
function Home() {
    const handleSubmit = (e) => {
        e.preventDefault();
        setError("email is required");

    };
    const emailId = useId();
    const passwordId = useId();
    const errorId = useId();

    const [error, setError] = useState("");
    return (
        <div>
            <h1>Home Page </h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor={emailId}>Email : </label>
                <input type="text" htmlFor={emailId} aria-describedby={error ? errorId : undefined} />
                <br />
                <label htmlFor={passwordId}>Password : </label>
                <input type="password" htmlFor={passwordId} />

                {/* Error Message */}
                {error && (
                    <p id={errorId} style={{ color: "red" }}>
                        {error}
                    </p>
                )}
                <button type="submit">Submit</button>
            </form>

        </div>
    );
}
export default Home;