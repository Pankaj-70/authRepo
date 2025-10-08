import React from "react";

const InputField = ({ form, handleChange, textContent, labelName, placeholder }) => {
  return (
    <div className="flex flex-col">
      <label
        htmlFor={labelName}
        className="text-sm font-semibold text-cyan-200 mb-1"
      >
        {textContent}
      </label>
      <input
        id={labelName}
        name={labelName}
        type={labelName === "password" ? "password" : "text"}
        placeholder={placeholder}
        value={form[labelName]}
        onChange={handleChange}
        className="p-2 rounded-md bg-slate-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-500"
      />
    </div>
  );
};

export default InputField;
