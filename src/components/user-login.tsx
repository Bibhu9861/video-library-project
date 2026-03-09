import axios from "axios";
import { useFormik } from "formik";
import { useCookies } from "react-cookie";
import { Link, useNavigate } from "react-router-dom";

export function UserLogin() {

    const [cookies, setCookie] = useCookies(['userid']);
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            user_id: '',
            password: ''
        },
        onSubmit: (user) => {

            axios.get("http://127.0.0.1:5050/get-users")
                .then(response => {
                    const account = response.data.find((item: any) => item.user_id === user.user_id);

                    if (!account) {
                        navigate('/user-login-error');
                        return;
                    }

                    if (account.password !== user.password) {
                        alert("Invalid Password");
                        return;
                    }

                    // set cookie for 1 day
                    setCookie('userid', user.user_id, {
                        path: '/',
                        maxAge: 24 * 60 * 60 // 1 day
                    });

                    navigate('/user-dashboard');
                });

        }
    });

    return (
        <div>
            <h2>User Login</h2>
            <form onSubmit={formik.handleSubmit}>
                <dl>
                    <dt>User Id</dt>
                    <dd><input type="text" name="user_id" onChange={formik.handleChange} /></dd>

                    <dt>Password</dt>
                    <dd><input type="password" name="password" onChange={formik.handleChange} /></dd>
                </dl>
                <button type="submit" className="btn btn-warning">Login</button>
            </form>

            <div className="mt-3">
                <Link to="/user-register">Create New Account</Link>
            </div>
        </div>
    );
}