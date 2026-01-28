import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from "yup";

import { useDispatch } from 'react-redux';
import axios from 'axios';
import { setAuthState } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';


const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email required"),
  password: Yup.string()
    .min(6, "Minimum 6 characters")
    .required("Password required"),
});

function Login() {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    return (
    <Formik
      initialValues={{ email: '', password: '' }}
      validationSchema={validationSchema}
      onSubmit={async  (values, { setSubmitting}) => {
        console.log("submitting form    ...", values);
            setTimeout(() => {
                console.log(JSON.stringify(values, null, 2));
                setSubmitting(false);
            }, 400);    
            try {
                const response = await axios.get('https://jsonplaceholder.typicode.com/users');
                dispatch(setAuthState({ isAuthenticated: true, user: response.data[0] }));
                
                setTimeout(() => {
                    // redirct to home page or other page after login
                    navigate('/');
                }, 1000);
            } catch (error) {
                console.error('Error fetching users:', error);
            }
      }}
    >
      {({ isSubmitting }) => (
        <Form>
          <div>
            <label htmlFor="email">Email:</label>
            <Field type="email" name="email" />
            <ErrorMessage name="email" component="div" />
          </div>
          <div>
            <label htmlFor="password">Password:</label>
            <Field type="password" name="password" />
            <ErrorMessage name="password" component="div" />
          </div>
          <button type="submit" disabled={isSubmitting}>
            Login
          </button>
        </Form>
      )}
    </Formik>   
  );
}   

export default Login;