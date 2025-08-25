import { Formik, Form } from "formik";
import * as Yup from "yup";
import SignupInput from "./signupInput";

function callApi(values) {
  console.log("Form submitted:", values.name, values.email,values.password,);
}

function SignupPage() {
  const schema = Yup.object().shape({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Password is required"),
  });

  const initialValues = {
    name: "",
    email: "",
    password: "",
  };

  return (
    <div>
      <Formik
        initialValues={initialValues}
        validationSchema={schema}
        onSubmit={callApi}>
        {({ errors,touched, values,handleChange,handleBlur, handleSubmit,
         }) => (
          <Form onSubmit={handleSubmit}>
            <SignupInput
              label="name"
              id="name"
              type="text"
              name="name"
              placeholder="Enter the name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.name &&  touched.name && <div className="text-red-500">{errors.name}</div>}

            <SignupInput
            label="email"
              id="email"
              type="email"
              name="email"
              placeholder="Enter the email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          {errors.email  && touched.email && <div className="text-red-500">{errors.email}</div>}

            <SignupInput
             label="password"   
              id="password"
              type="password"
              name="password"
              placeholder="Enter the password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
         {errors.password  && touched.password && <div className="text-red-500">{errors.password}</div>}


            <button type="submit" className="border p-2 mt-4">
              Submit
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default SignupPage;




