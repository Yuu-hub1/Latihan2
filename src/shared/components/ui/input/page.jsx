"use client"

export default function Input({  
  style = "flex w-full border border-gray-500 rounded p-2", 
  type = "text", 
  placeholder = "placeholder", 
  name,
  label,
  req, 
  error,
  ...props
}) {
  return (
    <div className="flex flex-col gap-0">
        <label htmlFor={name}>{label}<span className="text-red-700">{req}</span></label>
        <input name={name} id={name} placeholder={placeholder} type={type} className={style} {...props} />
        {error && <span className="text-red-700 text-sm">{error}</span> }
    </div>
  );
}
