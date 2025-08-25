import React from "react"
function UseFormikInput({label,id,name,type,value,placeholder,onBlur,onChange,required, handleOnBlur}){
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
        className="border border-black p-2 w-full"

         />

    </div>
    )
}
export default UseFormikInput;


