import { Formik, Form, useFormik } from "formik";
import * as Yup from "yup";
import UseFormikInput from "./UseFormikInput";

function callApi(values) {
  console.log("Form submitted:", values.name, values.email,values.password,);
}


function UseFormikSignup() {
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
    const  formik=useFormik({
        initialValues:initialValues,
        validationSchema:schema,
        onSubmit:callApi,

    })
    const { errors,touched, values,handleChange,handleBlur, handleSubmit}=formik;

  return (
    <div>
     
          <form onSubmit={handleSubmit}>
            <UseFormikInput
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

            <UseFormikInput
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

            <UseFormikInput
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
          </form>
        
    </div>
  );
}

export default UseFormikSignup;




