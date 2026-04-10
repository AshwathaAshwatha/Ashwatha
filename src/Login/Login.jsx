
import {useState} from "react";
import {useNavigate} from "react-router-dom";

function Login() {
    const [useName, setUserName] = useState(" ");
    const [password, setpassword] = useState(" ");

    const Navigatetopages = useNavigate();
    function iamtryingtologin() {
        if (useName === "ashwatha" && password === "123") {
            Navigatetopages("/home");
        } else {
            Navigatetopages("/");
        }
    }

    return (

        <div>
            <h1>Login page</h1>

            
            <input type="text" value={useName} onChange={(e) => setUserName(e.target.value)} />
            <br />

         <input type="password" value={password} onChange={(e) => setpassword(e.target.value)} />

            <br />
            <button onClick={iamtryingtologin}> Login</button>
        </div>

    );
}
export default Login;
