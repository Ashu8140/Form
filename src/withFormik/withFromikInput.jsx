import React from "react"
function WithFormikInput({label,id,name,type,value,placeholder,onBlur,onChange,required, handleOnBlur}){
    return (<div>
         {label && <label htmlFor={id} className="block mb-1">{label}</label>}
        <input 
        id={id}
        name={name}
        type={type} 
        value={value}
        placeholder={placeholder}
        required={required}
        onChange={onChange}  
        onBlur={onBlur}
        className="border border-black w-80 rounded-sm p-2 "

         />

    </div>
    )
}
export default WithFormikInput;



