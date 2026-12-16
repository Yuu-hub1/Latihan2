"use client"

export default function Button({ 
  type,
  value = "Tombol", 
  onClick = () => {}, 
  style = "bg-sky-700 rounded border text-white py-1 px-3" 
}) {
  return (
    <button type={type} className={style} onClick={onClick}>
      {value}
    </button>
  );
}
