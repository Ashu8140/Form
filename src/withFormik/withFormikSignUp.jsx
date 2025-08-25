// withFormikSignUp.jsx
import { withFormik } from "formik";
import * as Yup from "yup";
import WithFormikInput from "./withFromikInput";

function callApi(values) {
  console.log("Form submitted:", values.name, values.email,values.password);
}


const schema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
});

export function WithFormikSignup({
  values,
  errors,
  touched,
  handleChange,
  handleBlur,
  handleSubmit,
}) {

  return (
    <div className=" h-screen flex justify-center items-center  "> 
    <form onSubmit={handleSubmit}
      className="border border-gray-400 p-6 rounded-xl shadow-lg bg-white"
      >
      <WithFormikInput
        label="Name"
        id="name"
        type="text"
        name="name"
        placeholder="Enter the name"
        value={values.name}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {errors.name && touched.name && <div className="text-red-500">{errors.name}</div>}

      <WithFormikInput
        label="Email"
        id="email"
        type="email"
        name="email"
        placeholder="Enter the email"
        value={values.email}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {errors.email && touched.email && <div className="text-red-500">{errors.email}</div>}

      <WithFormikInput
        label="Password"
        id="password"
        type="password"
        name="password"
        placeholder="Enter the password"
        value={values.password}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {errors.password && touched.password && <div className="text-red-500">{errors.password}</div>}

      <button type="submit" className="border p-2 mt-4 bg-indigo-500">
        Submit
      </button>
    </form>
    </div>
  );
}

const WithFormikForm = withFormik({
  mapPropsToValues: () => ({
    name: "",
    email: "",
    password: "",
  }),
  validationSchema: schema,
  handleSubmit: callApi,
})(WithFormikSignup);

export default WithFormikForm;

